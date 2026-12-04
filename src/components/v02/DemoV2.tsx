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
  { id: "propostas", label: "Propostas", icon: "propostas" },
  { id: "operacao", label: "Operações", icon: "operacao" },
  { id: "receita", label: "Receita", icon: "receita" },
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
    <section id="demonstracao" aria-labelledby="demonstracao-title" className="theme-light bg-background text-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          n="03"
          label="Demonstração"
          title={
            <span id="demonstracao-title">
              Uma nova <Accent>perspectiva</Accent> sobre a gestão.
            </span>
          }
          lead="Explore uma demonstração interativa do SLOG ONE e conheça as possibilidades de integração entre os diferentes departamentos da empresa."
        />

        <div className="v2-shadow mt-12 overflow-hidden rounded-[24px] border border-line-strong bg-background">
          {/* barra superior da janela */}
          <div className="flex items-center justify-between gap-4 border-b border-line bg-surface px-4 py-3 md:px-6">
            <span className="text-[15px] tracking-[-0.02em]">SLOG ONE</span>
            <span className="hidden text-[13px] text-muted sm:block">{cur.label}</span>
            <span className="v2-mono flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[11px] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5c00]" />
              Demonstração · dados fictícios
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
                        on ? "border-[#202221] bg-[#202221] text-white" : "border-line bg-surface text-muted hover:text-foreground"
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
              {tab === "propostas" && <Commercial />}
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
