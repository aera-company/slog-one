"use client";

import { useEffect, useState } from "react";
import { Accent, SectionHead } from "@/components/v02/ui";
import { Icon, type IconName } from "@/components/ui/Icon";
import { DashboardV2 } from "@/components/v02/DashboardV2";
import { Assistant } from "@/components/v02/Assistant";
import { People } from "@/components/sections/People";
import { Commercial } from "@/components/sections/Commercial";
import { Operations } from "@/components/sections/Operations";
import { Revenue } from "@/components/sections/Revenue";
import { Assets } from "@/components/sections/Assets";
import { DEMO_TAB_EVENT, type DemoTab } from "@/lib/scrollTo";

const TABS: { id: DemoTab; label: string; icon: IconName }[] = [
  { id: "central", label: "Central de operações", icon: "central" },
  { id: "pessoas", label: "Pessoas", icon: "pessoas" },
  { id: "operacao", label: "Operações", icon: "operacao" },
  { id: "receita", label: "Receita", icon: "receita" },
  { id: "propostas", label: "Propostas", icon: "propostas" },
  { id: "ativos", label: "Equipamentos", icon: "ativos" },
  { id: "assistente", label: "Assistente", icon: "ia" },
];

/* 03 · DEMONSTRAÇÃO · o software como objeto único, no design system da V02 */
export function DemoV2() {
  const [tab, setTab] = useState<DemoTab>("central");

  useEffect(() => {
    const on = (e: Event) => setTab((e as CustomEvent<DemoTab>).detail);
    window.addEventListener(DEMO_TAB_EVENT, on);
    return () => window.removeEventListener(DEMO_TAB_EVENT, on);
  }, []);

  const cur = TABS.find((t) => t.id === tab)!;

  return (
    <section id="demonstracao" aria-labelledby="demonstracao-title" className="theme-cobalt relative overflow-clip bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(120%_80%_at_80%_0%,rgba(255,255,255,.14),transparent_60%)]" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          n="04"
          label="Demonstração"
          title={
            <span id="demonstracao-title">
              Uma nova <Accent>perspectiva</Accent> sobre a gestão.
            </span>
          }
          lead="Explore uma demonstração interativa do SLOG ONE. As áreas seguem a ordem das etapas: pessoas e operação primeiro, propostas e recursos depois."
        />

        <div className="theme-light v3-window mt-14 overflow-hidden rounded-[24px] bg-background text-foreground">
          {/* barra superior da janela */}
          <div className="flex items-center justify-between gap-4 border-b border-line bg-surface px-4 py-3 md:px-6">
            <span className="flex items-center gap-2 whitespace-nowrap text-[15px] tracking-[-0.02em]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/slog-symbol-color.svg" alt="" width={20} height={20} />
              SLOG ONE
              <span className="hidden text-muted sm:inline">/ {cur.label}</span>
            </span>
            <span className="v2-mono flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[11px] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
              <span className="whitespace-nowrap">
                <span className="hidden sm:inline">Demonstração · </span>dados fictícios
              </span>
            </span>
          </div>

          <div className="lg:grid lg:grid-cols-[72px_1fr] xl:grid-cols-[216px_1fr]">
            {/* trilho de ícones */}
            <div role="tablist" aria-label="Áreas do sistema" className="scroll-x border-b border-line p-3 lg:border-b-0 lg:border-r">
              <div className="flex gap-2 lg:sticky lg:top-24 lg:flex-col">
                {TABS.map((t) => {
                  const on = t.id === tab;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      id={`v2tab-${t.id}`}
                      aria-selected={on}
                      aria-controls="v2-demo-panel"
                      aria-label={t.label}
                      title={t.label}
                      onClick={() => setTab(t.id)}
                      className={`flex h-12 shrink-0 items-center gap-3 rounded-full border px-[13px] text-sm transition-colors xl:px-4 ${
                        on ? "border-[#082c9c] bg-[#082c9c] text-white shadow-[0_10px_20px_-12px_rgba(8,44,156,.8)]" : "border-line bg-surface text-muted hover:border-line-strong hover:text-foreground"
                      }`}
                    >
                      <Icon name={t.icon} size={20} />
                      <span className="whitespace-nowrap lg:hidden xl:inline">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div id="v2-demo-panel" role="tabpanel" aria-labelledby={`v2tab-${tab}`} key={tab} className="v2-panel-in min-w-0 p-4 md:p-6">
              {tab === "central" && <DashboardV2 />}
              {tab === "pessoas" && <People />}
              {tab === "propostas" && (
                <>
                  <p className="mb-5 flex max-w-[72ch] items-start gap-3 rounded-[14px] border border-line bg-surface p-4 text-sm leading-relaxed text-muted">
                    <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff6000]" />
                    <span>
                      <strong className="font-medium text-foreground">Etapa 4.</strong> A SLOG CLEAN já tem Forms e um app de propostas em uso. O SLOG ONE se conecta a eles: a proposta aceita vira OS e equipe sem redigitação. O gerador abaixo mostra a lógica de preço, não substitui o que existe.
                    </span>
                  </p>
                  <Commercial />
                </>
              )}
              {tab === "operacao" && <Operations />}
              {tab === "receita" && <Revenue />}
              {tab === "ativos" && <Assets />}
              {tab === "assistente" && <Assistant />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
