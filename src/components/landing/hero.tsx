import Link from "next/link";
import { branding } from "@/lib/branding";
import { SectionBadge } from "../ui";

export function Hero() {
  return (
    <section className="premium-grid container relative grid gap-8 overflow-hidden py-12 md:grid-cols-[1.08fr_0.92fr] md:py-20">
      <div className="relative z-10 flex flex-col justify-center">
        <SectionBadge>MVP pensado para monetizacao rapida</SectionBadge>
        <h1 className="section-title mt-6 max-w-2xl">{branding.heroPitch}</h1>
        <p className="section-copy mt-6 max-w-xl">
          {branding.valueProposition} Um micro-SaaS direto ao ponto para quem precisa vender mais
          sem parecer amador.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/gerador" className="btn-primary text-center">
            Testar gratis agora
          </Link>
          <Link href="/ativar-premium" className="btn-secondary text-center">
            Ativar Premium por codigo
          </Link>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {[
            ["8 formatos", "saidas prontas por produto"],
            ["5 geracoes", "gratis por dia no plano free"],
            ["Premium manual", "venda por Pix e libere por codigo"],
          ].map(([title, copy]) => (
            <div
              key={title}
              className="rounded-[28px] border border-white/80 bg-white/80 p-4 shadow-[0_12px_30px_rgba(24,33,27,0.06)]"
            >
              <div className="text-lg font-black text-slate-900">{title}</div>
              <div className="mt-1 text-sm text-slate-600">{copy}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-700">
          <span className="rounded-full bg-white/85 px-4 py-2 shadow-sm">Sem API paga</span>
          <span className="rounded-full bg-white/85 px-4 py-2 shadow-sm">Deploy facil na Vercel</span>
          <span className="rounded-full bg-white/85 px-4 py-2 shadow-sm">Mobile-first</span>
        </div>
      </div>

      <div className="relative z-10">
        <div className="absolute -right-8 top-12 h-40 w-40 rounded-full bg-[var(--accent)]/12 blur-3xl" />
        <div className="absolute -left-8 bottom-10 h-40 w-40 rounded-full bg-[var(--brand)]/12 blur-3xl" />

        <div className="glass-card relative rounded-[36px] border border-white/80 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand)]">
                Prova visual
              </div>
              <h2 className="mt-2 text-2xl font-black">Anuncios saindo com cara de produto</h2>
            </div>
            <div className="pill bg-[var(--accent-soft)] text-[var(--accent)]">Demo realista</div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="grid gap-3 sm:grid-cols-[1fr_0.78fr]">
              <div className="rounded-[28px] bg-[var(--card-muted)] p-5">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                  Entrada
                </div>
                <div className="mt-3 text-sm text-slate-700">
                  Air Fryer 5L • De R$399,90 por R$279,90 • Shopee • Tom persuasivo
                </div>
              </div>

              <div className="rounded-[28px] bg-[linear-gradient(135deg,#14532d_0%,#1e7b46_100%)] p-5 text-white">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">
                  Conversao
                </div>
                <div className="mt-3 text-3xl font-black">30% OFF</div>
                <div className="mt-1 text-sm text-white/80">R$120,00 de economia</div>
              </div>
            </div>

            <div className="shimmer-line rounded-[28px] bg-white p-5 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                Saida
              </div>
              <div className="mt-3 text-sm leading-7 text-slate-700">
                Oferta que vale o clique. Air Fryer 5L saindo por R$279,90 na Shopee. De
                R$399,90 por R$279,90. 30% OFF e R$120,00 de economia. Para quem quer comprar
                melhor, com desconto que chama atencao. Confira no link.
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-[24px] border border-dashed border-[var(--brand)]/20 p-4 text-sm text-slate-700">
                Geracao por regras internas
              </div>
              <div className="rounded-[24px] border border-dashed border-[var(--brand)]/20 p-4 text-sm text-slate-700">
                Sem custo variavel por uso
              </div>
              <div className="rounded-[24px] border border-dashed border-[var(--brand)]/20 p-4 text-sm text-slate-700">
                Feito para mobile e desktop
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
