"use client";

import { useState } from "react";
import { getCodes, getProfile, saveCodes, saveProfile } from "@/lib/storage";

export function ActivationCard() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("Digite o código recebido após o pagamento via Pix.");

  function handleActivate() {
    const codes = getCodes();
    const index = codes.findIndex((item) => item.code.toLowerCase() === code.toLowerCase().trim());

    if (index === -1) {
      setMessage("Código não encontrado.");
      return;
    }

    if (!codes[index].active) {
      setMessage("Este código já foi usado ou está desativado.");
      return;
    }

    const profile = getProfile();
    const updatedCodes = [...codes];
    updatedCodes[index] = {
      ...updatedCodes[index],
      active: false,
      redeemedAt: new Date().toISOString(),
    };

    saveCodes(updatedCodes);
    saveProfile({
      ...profile,
      plan: "premium",
      premiumCode: updatedCodes[index].code,
      unlockedAt: new Date().toISOString(),
    });

    setMessage("Premium ativado com sucesso neste navegador.");
    setCode("");
  }

  return (
    <article className="glass-card rounded-[32px] p-6 md:p-8">
      <div className="pill bg-[var(--accent-soft)] text-[var(--accent)]">Ativação manual</div>
      <h1 className="mt-6 text-3xl font-black">Ativar Premium</h1>
      <p className="mt-3 max-w-xl text-slate-600">
        Modelo ideal para vender por Pix no início: você confirma o pagamento e libera um código
        no painel admin.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <input
          className="input-base flex-1"
          placeholder="Digite seu código"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button className="btn-primary" onClick={handleActivate}>
          Ativar agora
        </button>
      </div>

      <div className="mt-5 rounded-[24px] bg-[var(--card-muted)] p-4 text-sm text-slate-700">
        {message}
      </div>
    </article>
  );
}
