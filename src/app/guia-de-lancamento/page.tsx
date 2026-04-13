import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { brandSuggestions, branding } from "@/lib/branding";
import {
  firstCustomers,
  launchIdeas,
  niches,
  postIdeas,
  premiumOffers,
  quickLaunchStrategy,
} from "@/lib/marketing";

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="glass-card rounded-[32px] p-6 md:p-8">
      <h2 className="text-2xl font-black">{title}</h2>
      <div className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
        {items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </article>
  );
}

export default function LaunchGuidePage() {
  return (
    <>
      <Header />
      <main className="container py-12">
        <section className="glass-card rounded-[32px] p-6 md:p-8">
          <div className="pill bg-[var(--brand-soft)] text-[var(--brand)]">Guia comercial</div>
          <h1 className="mt-6 text-4xl font-black">Material pronto para lancar o micro-SaaS</h1>
          <p className="mt-4 max-w-3xl text-slate-600">
            Este projeto ja inclui direcao de marca, nichos, divulgacao, oferta premium e conteudo
            para comecar sem gateway, sem backend e com custo inicial o mais proximo possivel de
            zero.
          </p>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Block title="Divulgacao organica" items={launchIdeas} />
          <Block title="Estrategia de lancamento rapido" items={quickLaunchStrategy} />
          <Block title="Como conseguir os primeiros clientes" items={firstCustomers} />
          <Block title="Nichos para vender" items={niches} />
          <Block title="10 ideias de posts" items={postIdeas} />
          <Block title="3 variacoes de oferta premium" items={premiumOffers} />
        </div>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="glass-card rounded-[32px] p-6 md:p-8">
            <h2 className="text-2xl font-black">Nome final recomendado</h2>
            <div className="mt-5 rounded-[24px] bg-[var(--card-muted)] p-5">
              <div className="text-sm font-black uppercase tracking-[0.15em] text-[var(--brand)]">
                Marca escolhida
              </div>
              <div className="mt-2 text-3xl font-black text-slate-900">{branding.name}</div>
              <div className="mt-2 text-sm text-slate-600">{branding.slogan}</div>
            </div>
            <h3 className="mt-6 text-lg font-black">Outras opcoes fortes</h3>
            <div className="mt-5 space-y-3 text-slate-700">
              {brandSuggestions.slice(1).map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </article>

          <article className="glass-card rounded-[32px] p-6 md:p-8">
            <h2 className="text-2xl font-black">Sugestao de dominio</h2>
            <p className="mt-5 text-slate-700">{branding.domainSuggestion}</p>
            <p className="mt-4 text-sm text-slate-600">
              Se quiser economizar no inicio, use um subdominio da Vercel ate validar as primeiras
              vendas.
            </p>
            <p className="mt-4 text-sm text-slate-600">
              Dominios alternativos: {branding.alternateDomains.join(" e ")}
            </p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
