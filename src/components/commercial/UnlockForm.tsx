"use client";

import { useActionState } from "react";
import Image from "next/image";
import Link from "next/link";
import { unlock, type UnlockState } from "@/app/condicao-comercial/actions";
import { SymbolMark } from "@/components/commercial/SymbolMark";

export function UnlockForm({ available }: { available: boolean }) {
  const [state, action, pending] = useActionState<UnlockState, FormData>(unlock, {});

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-[#082c9c] text-white">
      <div aria-hidden className="pointer-events-none absolute -right-[18vw] -top-[12vw] w-[70vw] max-w-[900px] opacity-[0.13]">
        <SymbolMark mono />
      </div>
      <header className="relative mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-6 md:px-10">
        <Link href="/" className="flex items-center gap-3 text-[15px] tracking-[-0.02em]">
          <span className="h-6 w-6">
            <SymbolMark />
          </span>
          SLOG ONE
        </Link>
        <Image src="/brand/aera-wordmark-white.png" alt="AERA" width={96} height={22} className="h-[13px] w-auto opacity-80" />
      </header>

      <div className="relative mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-5 pb-20 md:px-10">
        <p className="v2-mono flex items-center gap-3 text-xs text-white/70">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
          Acesso restrito
        </p>
        <h1 className="mt-6 max-w-[12ch] text-[clamp(2.8rem,8vw,7rem)] font-light leading-[0.95] tracking-[-0.045em]">
          Condição <em className="v2-accent">comercial</em>.
        </h1>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-white/75">Investimento, formas de pagamento e aceite do SLOG ONE. Digite a senha que a AERA enviou para você.</p>

        {available ? (
          <form action={action} className="mt-10 flex w-full max-w-[460px] flex-col gap-3 sm:flex-row">
            <label htmlFor="senha" className="sr-only">
              Senha
            </label>
            <input
              id="senha"
              name="senha"
              type="password"
              required
              autoComplete="off"
              autoCapitalize="none"
              placeholder="Senha"
              aria-invalid={Boolean(state.error)}
              aria-describedby={state.error ? "senha-erro" : undefined}
              className="h-14 flex-1 rounded-full border border-white/30 bg-white/10 px-6 text-lg text-white outline-none backdrop-blur placeholder:text-white/50 focus:border-white"
            />
            <button type="submit" disabled={pending} className="h-14 rounded-full bg-[#ff6000] px-8 text-base font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60">
              {pending ? "Abrindo…" : "Abrir"}
            </button>
          </form>
        ) : (
          <p className="mt-10 text-white/80">Página indisponível no momento.</p>
        )}
        <p id="senha-erro" role="alert" className="mt-4 min-h-6 text-sm text-[#ffb27f]">
          {state.error}
        </p>
      </div>
    </main>
  );
}
