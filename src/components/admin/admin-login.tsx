"use client";

import { useActionState } from "react";
import { loginAdmin } from "@/lib/admin-auth";

const initialState = { success: false, message: "" };

export function AdminLogin() {
  const [state, action, pending] = useActionState(loginAdmin, initialState);

  return (
    <div className="container py-14">
      <article className="glass-card mx-auto max-w-xl rounded-[32px] p-8">
        <div className="pill bg-[var(--card-muted)] text-slate-700">Admin</div>
        <h1 className="mt-6 text-3xl font-black">Entrar no painel</h1>
        <p className="mt-3 text-slate-600">
          A senha é lida da variável <code>ADMIN_PASSWORD</code>, mantendo o acesso simples para o MVP.
        </p>

        <form action={action} className="mt-8 space-y-4">
          <input className="input-base" type="password" name="password" placeholder="Senha do admin" />
          <button className="btn-primary w-full" disabled={pending}>
            {pending ? "Entrando..." : "Acessar painel"}
          </button>
        </form>

        {state.message && (
          <div className="mt-5 rounded-[24px] bg-[var(--card-muted)] p-4 text-sm text-slate-700">
            {state.message}
          </div>
        )}
      </article>
    </div>
  );
}
