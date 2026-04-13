"use client";

import { useEffect, useMemo, useState } from "react";
import { demoFormData } from "@/lib/defaults";
import { buildGeneration, bundlePieces } from "@/lib/generator";
import {
  getCodes,
  getHistory,
  getPlanSettings,
  getProfile,
  resetDailyUsageIfNeeded,
  saveHistory,
  saveProfile,
} from "@/lib/storage";
import type { GenerationRecord, GeneratedPieces, GeneratorFormData } from "@/lib/types";
import { CopyButton, ProgressRing } from "../ui";

const initialFormData: GeneratorFormData = demoFormData;

function emptyResult(): GeneratedPieces {
  return {
    whatsapp: "",
    instagram: "",
    tiktok: "",
    telegram: "",
    title: "",
    cta: "",
    hashtags: "",
    clean: "",
  };
}

function exportTxt(record: GenerationRecord) {
  const blob = new Blob([bundlePieces(record.result)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${record.formData.productName || "anuncio"}-${record.id}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

export function GeneratorPage() {
  const [formData, setFormData] = useState<GeneratorFormData>(initialFormData);
  const [history, setHistory] = useState<GenerationRecord[]>([]);
  const [result, setResult] = useState<GenerationRecord | null>(null);
  const [seed, setSeed] = useState(0);
  const [planLimit, setPlanLimit] = useState(5);
  const [premiumPrice, setPremiumPrice] = useState("9,90");
  const [plan, setPlan] = useState<"free" | "premium">("free");
  const [usage, setUsage] = useState(0);
  const [message, setMessage] = useState("Preencha os campos e gere seus anuncios.");

  useEffect(() => {
    const settings = getPlanSettings();
    const currentProfile = resetDailyUsageIfNeeded(getProfile());
    saveProfile(currentProfile);
    setHistory(getHistory());
    setPlanLimit(settings.freeDailyLimit);
    setPremiumPrice(settings.premiumPrice);
    setPlan(currentProfile.plan);
    setUsage(currentProfile.generationsToday);
  }, []);

  const isPremium = plan === "premium";
  const canGenerate = isPremium || usage < planLimit;

  function updateField<K extends keyof GeneratorFormData>(field: K, value: GeneratorFormData[K]) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function persistRecord(record: GenerationRecord) {
    const updatedHistory = [record, ...history].slice(0, plan === "premium" ? 50 : 8);
    setHistory(updatedHistory);
    setResult(record);
    saveHistory(updatedHistory);
  }

  function incrementUsage() {
    const profile = resetDailyUsageIfNeeded(getProfile());
    const nextProfile = {
      ...profile,
      generationsToday: profile.generationsToday + 1,
      lastGenerationDate: new Date().toISOString().slice(0, 10),
    };
    saveProfile(nextProfile);
    setPlan(nextProfile.plan);
    setUsage(nextProfile.generationsToday);
  }

  function handleGenerate(nextSeed = seed) {
    if (!formData.productName || !formData.currentPrice || !formData.productLink) {
      setMessage("Preencha pelo menos nome, preco atual e link para gerar.");
      return;
    }

    if (!canGenerate) {
      setMessage(`Voce atingiu o limite gratis. Ative o Premium por R$${premiumPrice}/mes.`);
      return;
    }

    const built = buildGeneration(formData, nextSeed);
    const record: GenerationRecord = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      formData,
      result: built.pieces,
      metrics: built.metrics,
      isFavorite: false,
    };

    persistRecord(record);
    incrementUsage();
    setSeed(nextSeed + 1);
    setMessage("Anuncios gerados com sucesso.");
  }

  function toggleFavorite(recordId: string) {
    const nextHistory = history.map((record) =>
      record.id === recordId ? { ...record, isFavorite: !record.isFavorite } : record,
    );
    setHistory(nextHistory);
    saveHistory(nextHistory);

    if (result?.id === recordId) {
      const updated = nextHistory.find((item) => item.id === recordId) ?? result;
      setResult(updated);
    }
  }

  function copyAll() {
    if (!result) return;
    navigator.clipboard.writeText(bundlePieces(result.result));
    setMessage("Todas as versoes foram copiadas.");
  }

  function handleActivateCode(code: string) {
    const codes = getCodes();
    const currentCode = codes.find((item) => item.code.toLowerCase() === code.toLowerCase().trim());

    if (!currentCode || !currentCode.active) {
      setMessage("Codigo invalido ou desativado.");
      return;
    }

    const profile = getProfile();
    saveProfile({
      ...profile,
      plan: "premium",
      premiumCode: currentCode.code,
      unlockedAt: new Date().toISOString(),
    });
    setPlan("premium");
    setMessage("Premium ativado neste navegador.");
  }

  const stats = useMemo(() => {
    const favorites = history.filter((item) => item.isFavorite).length;
    return {
      total: history.length,
      favorites,
      premiumStatus: isPremium ? "Premium ativo" : "Plano gratis",
    };
  }, [history, isPremium]);

  const pieces = result?.result ?? emptyResult();

  return (
    <div className="container py-10">
      <div className="mb-8 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-[34px] bg-[linear-gradient(135deg,#14532d_0%,#1e7b46_100%)] p-6 text-white shadow-[0_30px_90px_rgba(20,83,45,0.24)] md:p-8">
          <div className="pill bg-white/12 text-white">{stats.premiumStatus}</div>
          <h1 className="mt-5 text-4xl font-black leading-[0.95]">Gerador de anuncios com cara de produto pago</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/78">
            Preencha uma vez e receba textos prontos para diferentes canais. O fluxo foi refinado
            para parecer ferramenta de verdade, nao apenas formulario.
          </p>
        </section>

        <section className="glass-card rounded-[34px] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm font-black uppercase tracking-[0.16em] text-[var(--brand)]">
                Uso e plano
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Acompanhe limite gratis, volume salvo e status do plano.
              </p>
            </div>
            {!isPremium && <ProgressRing current={usage} total={planLimit} />}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[26px] bg-[var(--card-muted)] p-4">
              <div className="text-sm text-slate-500">Geracoes salvas</div>
              <div className="mt-2 text-3xl font-black">{stats.total}</div>
            </div>
            <div className="rounded-[26px] bg-[var(--card-muted)] p-4">
              <div className="text-sm text-slate-500">Favoritos</div>
              <div className="mt-2 text-3xl font-black">{stats.favorites}</div>
            </div>
            <div className="rounded-[26px] bg-[var(--card-muted)] p-4">
              <div className="text-sm text-slate-500">Plano</div>
              <div className="mt-2 text-3xl font-black">{isPremium ? "Pro" : "Free"}</div>
            </div>
          </div>
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <section className="glass-card rounded-[34px] p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="pill bg-[var(--brand-soft)] text-[var(--brand)]">Formulario rapido</div>
              <h2 className="mt-5 text-3xl font-black">Monte a oferta em poucos campos</h2>
              <p className="mt-3 max-w-xl text-slate-600">
                O foco aqui e velocidade. Preencha, gere, copie e publique sem friccao.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Nome do produto</span>
              <input className="input-base" value={formData.productName} onChange={(e) => updateField("productName", e.target.value)} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Categoria</span>
              <input className="input-base" value={formData.category} onChange={(e) => updateField("category", e.target.value)} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Preco antigo</span>
              <input className="input-base" value={formData.oldPrice} onChange={(e) => updateField("oldPrice", e.target.value)} placeholder="399,90" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Preco atual</span>
              <input className="input-base" value={formData.currentPrice} onChange={(e) => updateField("currentPrice", e.target.value)} placeholder="279,90" />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Link do produto</span>
              <input className="input-base" value={formData.productLink} onChange={(e) => updateField("productLink", e.target.value)} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Plataforma</span>
              <select className="input-base" value={formData.platform} onChange={(e) => updateField("platform", e.target.value as GeneratorFormData["platform"])}>
                {["Shopee", "Amazon", "Mercado Livre", "Magalu", "Loja propria", "Outra"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Publico-alvo</span>
              <input className="input-base" value={formData.audience} onChange={(e) => updateField("audience", e.target.value)} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Tom do anuncio</span>
              <select className="input-base" value={formData.tone} onChange={(e) => updateField("tone", e.target.value as GeneratorFormData["tone"])}>
                {["urgente", "persuasivo", "direto", "premium", "casual"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-3 rounded-[22px] border border-black/5 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
              <input type="checkbox" checked={formData.useEmoji} onChange={(e) => updateField("useEmoji", e.target.checked)} />
              Usar emoji
            </label>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button className="btn-primary flex-1" onClick={() => handleGenerate()}>
              Gerar anuncio
            </button>
            <button className="btn-secondary flex-1" onClick={() => handleGenerate(seed + 1)}>
              Regenerar variacao
            </button>
          </div>

          <div className="mt-5 rounded-[24px] bg-[var(--card-muted)] p-4 text-sm font-medium text-slate-700">
            {message}
          </div>

          {!isPremium && (
            <div className="mt-6 rounded-[30px] bg-[linear-gradient(135deg,#fff2e7_0%,#fffaf2_100%)] p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-sm font-black uppercase tracking-[0.15em] text-[var(--accent)]">
                    Upgrade sugerido
                  </div>
                  <p className="mt-2 max-w-lg text-sm leading-6 text-slate-700">
                    Libere geracoes ilimitadas, historico maior e extras por apenas R${premiumPrice}/mes.
                  </p>
                </div>
                <button className="btn-primary" onClick={() => handleActivateCode("TURBO-PIX-2026")}>
                  Testar codigo demo
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="space-y-6">
          <article className="glass-card rounded-[34px] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="pill bg-[var(--accent-soft)] text-[var(--accent)]">Saidas prontas</div>
                <h2 className="mt-5 text-3xl font-black">Resultados gerados</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Copie individualmente ou leve tudo de uma vez para publicar mais rapido.
                </p>
              </div>
              <div className="flex gap-3">
                <button className="btn-secondary px-4 py-2 text-sm" onClick={copyAll}>
                  Copiar tudo
                </button>
                {result && (
                  <button className="btn-secondary px-4 py-2 text-sm" onClick={() => exportTxt(result)}>
                    Exportar TXT
                  </button>
                )}
              </div>
            </div>

            <div className="mt-6 grid gap-4">
              {[
                ["WhatsApp", pieces.whatsapp],
                ["Instagram", pieces.instagram],
                ["TikTok", pieces.tiktok],
                ["Telegram", pieces.telegram],
                ["Titulo", pieces.title],
                ["CTA", pieces.cta],
                ["Hashtags", pieces.hashtags],
                ["Versao sem exagero", pieces.clean],
              ].map(([label, value]) => (
                <article key={label} className="rounded-[28px] border border-black/5 bg-white/92 p-5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-black">{label}</h3>
                    <CopyButton value={value} />
                  </div>
                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-700">
                    {value || "Aguardando geracao..."}
                  </p>
                </article>
              ))}
            </div>

            {result && (
              <div className="mt-6 flex flex-wrap gap-3">
                <button className="btn-secondary px-4 py-2 text-sm" onClick={() => toggleFavorite(result.id)}>
                  {result.isFavorite ? "Remover dos favoritos" : "Salvar nos favoritos"}
                </button>
              </div>
            )}
          </article>

          <article className="glass-card rounded-[34px] p-6 md:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black">Historico local</h2>
                <p className="mt-2 text-sm text-slate-600">Ultimas geracoes guardadas neste navegador.</p>
              </div>
              <div className="rounded-full bg-[var(--card-muted)] px-4 py-2 text-sm font-semibold text-slate-700">
                {history.length} itens
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {history.length === 0 && <p className="text-sm text-slate-600">Nenhuma geracao salva ainda.</p>}
              {history.map((item) => (
                <article key={item.id} className="rounded-[24px] bg-white/92 p-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-black">{item.formData.productName}</div>
                      <div className="text-sm text-slate-500">
                        {new Date(item.createdAt).toLocaleString("pt-BR")} • {item.formData.platform}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="btn-secondary px-4 py-2 text-sm" onClick={() => setResult(item)}>
                        Abrir
                      </button>
                      <button className="btn-secondary px-4 py-2 text-sm" onClick={() => toggleFavorite(item.id)}>
                        {item.isFavorite ? "Favorito" : "Favoritar"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
