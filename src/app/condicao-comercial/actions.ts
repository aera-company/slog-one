"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COMMERCIAL_COOKIE, COMMERCIAL_PATH, accessToken, checkPassword, isConfigured } from "@/server/commercial";

export type UnlockState = { error?: string };

export async function unlock(_prev: UnlockState, form: FormData): Promise<UnlockState> {
  if (!isConfigured()) return { error: "Página indisponível no momento." };
  const pass = String(form.get("senha") ?? "").slice(0, 120);
  if (!checkPassword(pass)) {
    await new Promise((r) => setTimeout(r, 600)); // freia tentativas em sequência
    return { error: "Senha incorreta. Confira com a AERA." };
  }
  (await cookies()).set(COMMERCIAL_COOKIE, accessToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: COMMERCIAL_PATH,
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect(COMMERCIAL_PATH);
}

export async function lock(): Promise<void> {
  (await cookies()).delete({ name: COMMERCIAL_COOKIE, path: COMMERCIAL_PATH });
  redirect(COMMERCIAL_PATH);
}
