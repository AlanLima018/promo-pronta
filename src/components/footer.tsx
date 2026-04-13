import Link from "next/link";
import { branding } from "@/lib/branding";

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white/70 py-10">
      <div className="container flex flex-col gap-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-bold text-slate-900">{branding.name}</div>
          <p>{branding.slogan}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/gerador">Testar gratis</Link>
          <Link href="/ativar-premium">Ativar Premium</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/guia-de-lancamento">Guia de lancamento</Link>
        </div>
      </div>
    </footer>
  );
}
