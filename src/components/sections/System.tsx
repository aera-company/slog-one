"use client";

import { useState } from "react";
import Image from "next/image";
import { Chapter } from "@/components/ui/Chapter";
import { Icon } from "@/components/ui/Icon";
import { Parallax } from "@/components/ui/Parallax";
import { MODULES } from "@/data/modules";
import { openDemoTab } from "@/lib/scrollTo";

const FLOW = ["Demanda", "Proposta", "Operação", "OS diária", "Relatório", "Medição", "Faturamento"];

/* 03 · O SISTEMA · dez frentes em ícones clicáveis sobre o azul da marca */
export function System() {
  const [sel, setSel] = useState(MODULES[0].id);
  const m = MODULES.find((x) => x.id === sel)!;

  return (
    <Chapter
      id="sistema"
      theme="blue"
      className="overflow-hidden"
      title="Um lugar para a operação inteira."
      lead="Parte do que a SLOG CLEAN já faz hoje e liga o que está separado. Toque em uma frente para ver o que ela resolve."
    >
      <Parallax amount={90} className="pointer-events-none absolute -right-24 top-10 hidden w-[520px] opacity-[0.09] lg:block">
        <Image src="/brand/slog-symbol-white.svg" alt="" width={728} height={712} className="h-auto w-full" />
      </Parallax>

      <div className="relative grid gap-10 lg:grid-cols-12">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:col-span-7">
          {MODULES.map((mod) => {
            const on = mod.id === sel;
            return (
              <li key={mod.id}>
                <button
                  type="button"
                  onClick={() => setSel(mod.id)}
                  aria-pressed={on}
                  className={`group flex h-full min-h-28 w-full flex-col items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-200 ${
                    on ? "border-white bg-white text-slog-blue shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]" : "border-white/30 text-white hover:-translate-y-1 hover:border-white hover:bg-white/10"
                  }`}
                >
                  <Icon name={mod.icon} size={28} />
                  <span className="text-sm font-semibold leading-tight">{mod.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <article aria-live="polite" className="flex flex-col gap-5 rounded-xl bg-white p-6 text-ink md:p-8 lg:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slog-blue text-white">
              <Icon name={m.icon} />
            </span>
            <span className="label-mono rounded-full bg-slog-orange px-3 py-1 text-ink">{m.phase} · sugestão</span>
          </div>
          <h3 className="font-display text-3xl leading-tight">{m.name}</h3>
          <p className="text-lg leading-snug">{m.what}</p>
          <p className="border-l-2 border-slog-orange pl-3 text-sm leading-relaxed text-[#535e6a]">{m.limit}</p>
          {m.tab ? (
            <button
              type="button"
              onClick={() => openDemoTab(m.tab!)}
              className="mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-ink px-5 text-sm font-medium text-white hover:bg-slog-blue"
            >
              Ver funcionando <span aria-hidden>→</span>
            </button>
          ) : (
            <p className="mt-auto text-sm text-[#535e6a]">Sem demonstração nesta versão. Detalhamos no discovery.</p>
          )}
        </article>
      </div>

      <div className="relative mt-14 border-t border-white/25 pt-6">
        <p className="label-mono text-white/80">Do pedido ao faturamento, uma linha só · ordem a validar</p>
        <ol className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-3">
          {FLOW.map((f, i) => (
            <li key={f} className="flex items-center gap-2">
              <span className={`rounded-full px-4 py-2 text-sm font-medium ${f === "Operação" || f === "OS diária" ? "bg-slog-orange text-ink" : "border border-white/40"}`}>{f}</span>
              {i < FLOW.length - 1 && <span aria-hidden className="text-white/60">→</span>}
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-[60ch] text-sm text-white/80">
          A proposta é organizar tudo em torno da <strong className="text-white">operação</strong>: ela reúne as OS de cada dia, e cada OS alimenta relatório, medição e faturamento. Resíduos ficam fora deste escopo.
        </p>
      </div>
    </Chapter>
  );
}
