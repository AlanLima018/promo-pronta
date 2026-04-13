import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container flex min-h-screen items-center justify-center py-12">
      <article className="glass-card max-w-xl rounded-[32px] p-8 text-center">
        <p className="pill bg-[var(--accent-soft)] text-[var(--accent)]">404</p>
        <h1 className="mt-6 text-4xl font-black">Página não encontrada</h1>
        <p className="mt-4 text-slate-600">Volte para a landing ou abra o gerador para continuar.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/" className="btn-primary">
            Ir para a landing
          </Link>
          <Link href="/gerador" className="btn-secondary">
            Abrir gerador
          </Link>
        </div>
      </article>
    </main>
  );
}
