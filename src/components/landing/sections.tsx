import Link from "next/link";
import { branding, brandSuggestions } from "@/lib/branding";
import {
  firstCustomers,
  launchIdeas,
  niches,
  premiumOffers,
  quickLaunchStrategy,
} from "@/lib/marketing";
import { SectionBadge } from "../ui";

export function BenefitsSection() {
  const items = [
    {
      title: "Mais velocidade",
      copy: "Gere multiplas versoes de anuncio com poucos campos e publique sem travar.",
    },
    {
      title: "Mais conversao",
      copy: "Adapte tom, CTA, urgencia e beneficios sem escrever tudo do zero.",
    },
    {
      title: "Mais presenca",
      copy: "Publique melhor em WhatsApp, Instagram, TikTok e Telegram.",
    },
    {
      title: "Mais monetizacao",
      copy: "Venda o proprio SaaS por Pix e libere o premium manualmente no inicio.",
    },
  ];

  return (
    <section id="beneficios" className="container py-8 md:py-16">
      <SectionBadge>Beneficios</SectionBadge>
      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <article key={item.title} className="glass-card rounded-[30px] p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-black text-[var(--accent)]">0{index + 1}</div>
              <div className="h-11 w-11 rounded-2xl bg-[var(--brand-soft)]" />
            </div>
            <h3 className="mt-5 text-2xl font-black">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  const steps = [
    "Preencha nome, preco, plataforma, publico e tom do anuncio.",
    "Clique em gerar para receber 8 saidas prontas para divulgacao.",
    "Copie, favorite, exporte em TXT e publique no canal certo.",
  ];

  return (
    <section id="como-funciona" className="container py-8 md:py-16">
      <div className="grid gap-6 md:grid-cols-[0.78fr_1.22fr]">
        <div className="rounded-[34px] bg-[linear-gradient(180deg,rgba(20,83,45,0.98)_0%,rgba(17,66,38,0.98)_100%)] p-8 text-white shadow-[0_24px_70px_rgba(20,83,45,0.22)]">
          <SectionBadge>Como funciona</SectionBadge>
          <h2 className="section-title mt-6 max-w-md text-white">Menos campo. Mais anuncio pronto.</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-white/76">
            O fluxo foi desenhado para uso rapido no celular e no desktop, com foco em copiar e
            divulgar no mesmo minuto.
          </p>
          <div className="mt-8 rounded-[26px] bg-white/10 p-5 text-sm leading-7 text-white/80">
            Ideal para afiliados, pequenos lojistas, criadores de conteudo e admins de grupos de
            oferta.
          </div>
        </div>

        <div className="grid gap-4">
          {steps.map((step, index) => (
            <article key={step} className="glass-card flex gap-5 rounded-[30px] p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand)] text-lg font-black text-white shadow-lg shadow-green-900/20">
                {index + 1}
              </div>
              <p className="text-base font-semibold leading-7 text-slate-700">{step}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PlansSection() {
  const premiumPrice = process.env.NEXT_PUBLIC_PREMIUM_PRICE ?? "9,90";

  return (
    <section id="planos" className="container py-8 md:py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <SectionBadge>Planos</SectionBadge>
          <h2 className="section-title mt-6 max-w-xl">Preco simples para validar rapido e vender logo.</h2>
        </div>
        <Link href="/ativar-premium" className="btn-secondary text-center">
          Quero vender via Pix primeiro
        </Link>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <article className="rounded-[34px] border border-black/5 bg-white/86 p-8 shadow-[0_20px_50px_rgba(24,33,27,0.06)]">
          <div className="pill bg-[var(--card-muted)] text-slate-700">Gratuito</div>
          <h3 className="mt-6 text-4xl font-black">R$0</h3>
          <p className="mt-3 text-slate-600">
            Perfeito para validar demanda, mostrar o produto e conseguir os primeiros usuarios.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-700">
            <p>Ate 5 geracoes por dia</p>
            <p>8 versoes automaticas por produto</p>
            <p>Favoritos e historico curto local</p>
          </div>
        </article>

        <article className="relative overflow-hidden rounded-[34px] bg-[linear-gradient(135deg,#14532d_0%,#1e7b46_100%)] p-8 text-white shadow-[0_28px_80px_rgba(20,83,45,0.3)]">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
          <div className="relative">
            <div className="pill bg-white/15 text-white">Premium</div>
            <h3 className="mt-6 text-4xl font-black">R${premiumPrice}/mes</h3>
            <p className="mt-3 max-w-md text-white/75">
              Venda por Pix no inicio e libere o plano usando codigo manual gerado no admin.
            </p>
            <div className="mt-6 space-y-3 text-sm text-white/90">
              <p>Geracoes ilimitadas</p>
              <p>Modelos extras e saidas premium</p>
              <p>Historico completo salvo localmente</p>
            </div>
            <div className="mt-8 rounded-[24px] bg-white/10 p-4 text-sm text-white/80">
              Oferta simples, ticket leve e implementacao sem gateway no MVP.
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export function BrandSection() {
  return (
    <section className="container py-8 md:py-16">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <article className="glass-card rounded-[32px] p-8">
          <SectionBadge>Branding</SectionBadge>
          <h2 className="mt-6 text-3xl font-black">Marca recomendada para lancamento rapido</h2>
          <div className="mt-5 rounded-[26px] bg-[var(--card-muted)] p-5">
            <div className="text-sm font-black uppercase tracking-[0.16em] text-[var(--brand)]">
              Nome escolhido
            </div>
            <div className="mt-2 text-3xl font-black text-slate-900">{branding.name}</div>
            <div className="mt-2 text-sm leading-6 text-slate-600">{branding.slogan}</div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {brandSuggestions.slice(1).map((name) => (
              <div key={name} className="rounded-[24px] bg-[var(--card-muted)] p-4 font-semibold text-slate-700">
                {name}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600">
            Dominio sugerido: <span className="font-semibold text-slate-900">{branding.domainSuggestion}</span>
          </p>
        </article>

        <article className="glass-card rounded-[32px] p-8">
          <SectionBadge>Paleta</SectionBadge>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {branding.colors.map((color) => (
              <div key={color.hex} className="rounded-[24px] bg-white p-4 shadow-sm">
                <div className="h-16 rounded-2xl" style={{ background: color.hex }} />
                <div className="mt-3 font-semibold">{color.name}</div>
                <div className="text-sm text-slate-500">{color.hex}</div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export function FaqSection() {
  const faqs = [
    {
      q: "Precisa de API paga para gerar os textos?",
      a: "Nao. O MVP usa regras internas, calculo de desconto e variacoes de template locais.",
    },
    {
      q: "Como funciona o Premium?",
      a: "Voce vende por Pix, gera um codigo no painel admin e o cliente ativa manualmente na tela de desbloqueio.",
    },
    {
      q: "Da para lancar sem backend?",
      a: "Sim. Este MVP usa localStorage no comeco para reduzir custo, tempo e complexidade.",
    },
  ];

  return (
    <section className="container py-8 md:py-16">
      <SectionBadge>FAQ</SectionBadge>
      <div className="mt-6 grid gap-4">
        {faqs.map((faq) => (
          <article key={faq.q} className="glass-card rounded-[28px] p-6">
            <h3 className="text-lg font-black">{faq.q}</h3>
            <p className="mt-3 text-slate-600">{faq.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function LaunchGuidePreview() {
  const blocks = [
    { title: "Divulgacao organica", items: launchIdeas },
    { title: "Lancamento rapido", items: quickLaunchStrategy },
    { title: "Primeiros clientes", items: firstCustomers },
    { title: "Nichos", items: niches },
    { title: "Ofertas premium", items: premiumOffers },
  ];

  return (
    <section className="container py-8 md:py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <SectionBadge>Marketing pronto</SectionBadge>
          <h2 className="section-title mt-6 max-w-2xl">O projeto ja sai com base comercial para vender.</h2>
        </div>
        <Link href="/guia-de-lancamento" className="btn-primary text-center">
          Ver guia de lancamento
        </Link>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {blocks.map((block) => (
          <article key={block.title} className="glass-card rounded-[30px] p-6">
            <h3 className="text-xl font-black">{block.title}</h3>
            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
              {block.items.slice(0, 3).map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
