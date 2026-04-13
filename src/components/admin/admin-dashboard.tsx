"use client";

import { useEffect, useMemo, useState } from "react";
import { logoutAdmin } from "@/lib/admin-auth";
import {
  getCodes,
  getHistory,
  getPlanSettings,
  getProfile,
  saveCodes,
  savePlanSettings,
  saveProfile,
} from "@/lib/storage";
import type { PlanSettings, PremiumCode } from "@/lib/types";

function generateCode() {
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `TURBO-${random}`;
}

export function AdminDashboard() {
  const [codes, setCodes] = useState<PremiumCode[]>([]);
  const [settings, setSettings] = useState<PlanSettings | null>(null);
  const [message, setMessage] = useState("Gerencie códigos e limites do plano por aqui.");

  useEffect(() => {
    setCodes(getCodes());
    setSettings(getPlanSettings());
  }, []);

  const profile = useMemo(() => getProfile(), []);
  const history = useMemo(() => getHistory(), []);

  function handleGenerateCode() {
    const nextCodes = [
      {
        code: generateCode(),
        active: true,
        createdAt: new Date().toISOString(),
      },
      ...codes,
    ];
    setCodes(nextCodes);
    saveCodes(nextCodes);
    setMessage("Novo código premium gerado.");
  }

  function toggleCode(codeValue: string) {
    const nextCodes = codes.map((code) =>
      code.code === codeValue ? { ...code, active: !code.active } : code,
    );
    setCodes(nextCodes);
    saveCodes(nextCodes);
  }

  function saveSettings() {
    if (!settings) return;
    savePlanSettings(settings);
    setMessage("Configurações de plano salvas.");
  }

  function togglePremiumForLocalUser() {
    const current = getProfile();
    const nextProfile = {
      ...current,
      plan: current.plan === "premium" ? ("free" as const) : ("premium" as const),
      unlockedAt: current.plan === "premium" ? undefined : new Date().toISOString(),
    };
    saveProfile(nextProfile);
    setMessage(`Plano local alterado para ${nextProfile.plan}.`);
  }

  return (
    <div className="container py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="pill bg-[var(--brand-soft)] text-[var(--brand)]">Painel admin MVP</div>
          <h1 className="mt-4 text-3xl font-black">Controle manual de monetização</h1>
        </div>
        <form action={logoutAdmin}>
          <button className="btn-secondary">Sair</button>
        </form>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <section className="glass-card rounded-[32px] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black">Usuário local simulado</h2>
              <p className="mt-2 text-sm text-slate-600">
                Perfeito para demonstração e operação inicial sem backend.
              </p>
            </div>
            <button className="btn-primary" onClick={togglePremiumForLocalUser}>
              Alternar premium
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-4 shadow-sm">
              <div className="text-sm text-slate-500">Usuário</div>
              <div className="mt-2 text-xl font-black">{profile.name}</div>
            </div>
            <div className="rounded-3xl bg-white p-4 shadow-sm">
              <div className="text-sm text-slate-500">Plano atual</div>
              <div className="mt-2 text-xl font-black">{profile.plan}</div>
            </div>
            <div className="rounded-3xl bg-white p-4 shadow-sm">
              <div className="text-sm text-slate-500">Gerações salvas</div>
              <div className="mt-2 text-xl font-black">{history.length}</div>
            </div>
            <div className="rounded-3xl bg-white p-4 shadow-sm">
              <div className="text-sm text-slate-500">Código ativo</div>
              <div className="mt-2 text-xl font-black">{profile.premiumCode ?? "Nenhum"}</div>
            </div>
          </div>
        </section>

        <section className="glass-card rounded-[32px] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black">Códigos premium</h2>
              <p className="mt-2 text-sm text-slate-600">Gere e ative manualmente conforme cada Pix confirmado.</p>
            </div>
            <button className="btn-primary" onClick={handleGenerateCode}>
              Gerar código
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {codes.map((code) => (
              <article key={code.code} className="rounded-[24px] bg-white/90 p-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-black">{code.code}</div>
                    <div className="text-sm text-slate-500">
                      {code.active ? "Disponível" : "Inativo/usado"} • {new Date(code.createdAt).toLocaleString("pt-BR")}
                    </div>
                  </div>
                  <button className="btn-secondary px-4 py-2 text-sm" onClick={() => toggleCode(code.code)}>
                    {code.active ? "Desativar" : "Reativar"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="glass-card rounded-[32px] p-6 md:p-8 xl:col-span-2">
          <h2 className="text-2xl font-black">Configurações dos planos</h2>
          <p className="mt-2 text-sm text-slate-600">Edite limite grátis e textos comerciais sem tocar no código.</p>

          {settings && (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Limite diário grátis</span>
                <input className="input-base" type="number" value={settings.freeDailyLimit} onChange={(e) => setSettings({ ...settings, freeDailyLimit: Number(e.target.value) || 0 })} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Preço do Premium</span>
                <input className="input-base" value={settings.premiumPrice} onChange={(e) => setSettings({ ...settings, premiumPrice: e.target.value })} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Texto plano grátis</span>
                <input className="input-base" value={settings.freeLabel} onChange={(e) => setSettings({ ...settings, freeLabel: e.target.value })} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Texto plano premium</span>
                <input className="input-base" value={settings.premiumLabel} onChange={(e) => setSettings({ ...settings, premiumLabel: e.target.value })} />
              </label>
              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Descrição premium</span>
                <textarea className="input-base min-h-28" value={settings.premiumDescription} onChange={(e) => setSettings({ ...settings, premiumDescription: e.target.value })} />
              </label>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button className="btn-primary" onClick={saveSettings}>
              Salvar configurações
            </button>
            <div className="rounded-[24px] bg-[var(--card-muted)] px-4 py-3 text-sm text-slate-700">
              {message}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
