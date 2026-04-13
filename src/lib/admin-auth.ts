"use server";

import { cookies } from "next/headers";

const COOKIE_NAME = "oferta_turbo_admin";

export async function loginAdmin(_prevState: { success: boolean; message: string }, formData: FormData) {
  const password = formData.get("password");
  const expected = process.env.ADMIN_PASSWORD ?? "admin123";

  if (password !== expected) {
    return { success: false, message: "Senha inválida." };
  }

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "authenticated", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return { success: true, message: "Acesso liberado." };
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value === "authenticated";
}
