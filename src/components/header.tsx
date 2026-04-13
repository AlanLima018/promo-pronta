import Link from "next/link";
import { branding } from "@/lib/branding";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-white/70 backdrop-blur-xl">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand)] text-lg font-black text-white shadow-lg shadow-green-900/20">
            {branding.shortName}
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand)]">
              Micro-SaaS
            </div>
            <div className="text-lg font-black">{branding.name}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex">
          <Link href="/#beneficios">Beneficios</Link>
          <Link href="/#como-funciona">Como funciona</Link>
          <Link href="/#planos">Planos</Link>
          <Link href="/gerador">Gerador</Link>
          <Link href="/ativar-premium">Ativar Premium</Link>
        </nav>
      </div>
    </header>
  );
}
