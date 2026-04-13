"use client";

import { useMemo, useState } from "react";

export function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="pill bg-[var(--brand-soft)] text-[var(--brand)]">
      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
      {children}
    </span>
  );
}

export function CopyButton({
  value,
  label = "Copiar",
}: {
  value: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <button className="btn-secondary px-4 py-2 text-sm" onClick={handleCopy}>
      {copied ? "Copiado!" : label}
    </button>
  );
}

export function ProgressRing({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const percent = useMemo(() => {
    if (total <= 0) return 100;
    return Math.min(100, Math.round((current / total) * 100));
  }, [current, total]);

  return (
    <div className="flex items-center gap-3">
      <div
        className="relative h-14 w-14 rounded-full bg-[conic-gradient(var(--brand)_0%_var(--p),rgba(20,83,45,0.08)_var(--p)_100%)] p-[6px]"
        style={{ ["--p" as string]: `${percent}%` }}
      >
        <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-sm font-black text-[var(--brand)]">
          {current}/{total}
        </div>
      </div>
      <div>
        <div className="text-sm font-bold text-slate-900">Uso diário do plano grátis</div>
        <div className="text-sm text-slate-600">Quando acabar, ative o Premium manualmente.</div>
      </div>
    </div>
  );
}
