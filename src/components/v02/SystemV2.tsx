"use client";

import { useState } from "react";
import { Accent, SectionHead } from "@/components/v02/ui";
import { Icon } from "@/components/ui/Icon";
import { MODULES } from "@/data/modules";
import { SYMBOL_PIECES, SYMBOL_VIEWBOX } from "@/content/symbol";
import { openDemoTab } from "@/lib/scrollTo";

const STATIONS = ["Demanda", "Proposta", "Operação", "Ordem de serviço", "Relatório", "Medição", "Faturamento"];
const PHASE: Record<string, string> = {
  "Etapa 1": "Etapa 1 · Equipe",
  "Etapa 2": "Etapa 2 · Operação diária",
  "Etapa 3": "Etapa 3 · Medição",
  "Etapa 4": "Etapa 4 · Propostas",
  "Etapa 5": "Etapa 5 · Recursos",
  "Etapa 6": "Etapa 6 · Inteligência",
};

/* 02 · O SISTEMA
   A janela em que o símbolo acabou de encaixar. Dentro dela, a linha de
   integração: escolher uma frente acende as estações em que ela atua. */
export function SystemV2() {
  const [sel, setSel] = useState("operacoes");
  const m = MODULES.find((x) => x.id === sel)!;

  return (
    <section id="sistema" aria-labelledby="sistema-title" className="theme-light bg-background text-foreground">
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-10 md:px-10 md:pb-32">
        <SectionHead
          n="02"
          label="O sistema"
          title={
            <span id="sistema-title">
              Uma plataforma. Toda a operação <Accent>conectada</Accent>.
            </span>
          }
          lead="O SLOG ONE trabalha por cima do que a SLOG CLEAN já usa: Forms, planilha de operações, escala e os scripts que o time construiu. Nada é jogado fora. O sistema organiza, conecta e protege o que já existe."
        />

        <div className="v2-shadow mt-12 overflow-hidden rounded-[24px] border border-line-strong bg-surface">
          {/* cabeçalho da janela */}
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 md:px-8">
            <div className="flex items-center gap-3">
              <svg viewBox={SYMBOL_VIEWBOX} className="h-8 w-8" aria-hidden>
                <path d={SYMBOL_PIECES.orangeBody} fill="#ff6000" />
                <path d={SYMBOL_PIECES.orangeArc} fill="#ff6000" />
                <path d={SYMBOL_PIECES.blueBody} fill="#002dc3" />
                <path d={SYMBOL_PIECES.blueArc} fill="#002dc3" />
              </svg>
              <span className="whitespace-nowrap text-lg tracking-[-0.02em]">SLOG ONE</span>
            </div>
            <span className="v2-mono text-right text-xs text-muted">Linha de integração<span className="hidden sm:inline"> · sequência a validar</span></span>
          </div>

          {/* linha de integração */}
          <div className="scroll-x px-5 py-10 md:px-8 md:py-14">
            <ol className="relative flex min-w-[720px] items-start justify-between" aria-label="Da demanda ao faturamento">
              <span aria-hidden className="absolute left-[7%] right-[7%] top-[13px] h-px bg-line-strong" />
              {STATIONS.map((st, i) => {
                const on = m.stations.includes(i);
                return (
                  <li key={st} className="relative flex w-[14.28%] flex-col items-center gap-3 text-center">
                    <span
                      className={`relative z-10 flex h-[27px] w-[27px] items-center justify-center rounded-full border transition-all duration-300 ${
                        on ? "scale-110 border-[#ff6000] bg-[#ff6000]" : "border-line-strong bg-surface"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-[#161b22]" : "bg-[#c4c9cf]"}`} />
                    </span>
                    <span className={`text-sm leading-tight transition-colors ${on ? "font-medium text-foreground" : "text-muted"}`}>{st}</span>
                    <span className="v2-mono text-[11px] text-muted">0{i + 1}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* frentes + detalhe */}
          <div className="grid border-t border-line lg:grid-cols-12">
            <div className="p-5 md:p-8 lg:col-span-7">
              <p className="v2-mono text-xs text-muted">Dez frentes · selecione para ver onde cada uma atua</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {MODULES.map((mod) => {
                  const on = mod.id === sel;
                  return (
                    <li key={mod.id}>
                      <button
                        type="button"
                        onClick={() => setSel(mod.id)}
                        aria-pressed={on}
                        className={`flex min-h-12 items-center gap-2.5 rounded-full border px-4 text-sm transition-colors ${
                          on ? "border-[#161b22] bg-[#161b22] text-white" : "border-line-strong hover:bg-[#fbfcfc]"
                        }`}
                      >
                        <Icon name={mod.icon} size={18} />
                        {mod.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-8 max-w-[58ch] text-sm leading-relaxed text-muted">
                A gestão de resíduos pertence a outra unidade e não integra esta proposta inicial.
              </p>
            </div>

            <article aria-live="polite" className="flex flex-col gap-4 border-t border-line bg-[#fbfcfc] p-5 md:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong">
                  <Icon name={m.icon} size={20} />
                </span>
                <span className="v2-mono text-xs text-muted">{PHASE[m.phase]}</span>
              </div>
              <h3 className="text-[28px] font-light leading-tight tracking-[-0.025em]">{m.name}</h3>
              <p className="text-[17px] leading-snug">{m.what}</p>
              <p className="border-l border-[#ff6000] pl-3 text-sm leading-relaxed text-muted">{m.limit}</p>
              {m.tab ? (
                <button type="button" onClick={() => openDemoTab(m.tab!)} className="mt-auto inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-[#161b22] px-6 text-sm font-medium text-white">
                  Ver na demonstração <span aria-hidden>→</span>
                </button>
              ) : (
                <p className="mt-auto text-sm text-muted">Sem demonstração nesta versão. O detalhamento ocorre na imersão.</p>
              )}
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
