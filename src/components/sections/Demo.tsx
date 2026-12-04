"use client";

import { useEffect, useState } from "react";
import { Chapter } from "@/components/ui/Chapter";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SimBadge } from "@/components/ui/primitives";
import { Dashboard } from "@/components/sections/Dashboard";
import { People } from "@/components/sections/People";
import { Commercial } from "@/components/sections/Commercial";
import { Operations } from "@/components/sections/Operations";
import { Revenue } from "@/components/sections/Revenue";
import { Assets } from "@/components/sections/Assets";
import { DEMO_TAB_EVENT, type DemoTab } from "@/lib/scrollTo";

const TABS: { id: DemoTab; label: string; icon: IconName; hint: string }[] = [
  { id: "central", label: "Central", icon: "central", hint: "A operação inteira em uma tela." },
  { id: "pessoas", label: "Pessoas", icon: "pessoas", hint: "Equipe elegível, escala e treinamentos." },
  { id: "propostas", label: "Propostas", icon: "propostas", hint: "Rascunho por m³, diária ou lump sum." },
  { id: "operacao", label: "Operação", icon: "operacao", hint: "OS diária, evidências e documentos." },
  { id: "receita", label: "Receita", icon: "receita", hint: "Executado conferido contra o contratado." },
  { id: "ativos", label: "Equipamentos", icon: "ativos", hint: "TAG, horas de uso e preventiva." },
];

/* 04 · DEMONSTRAÇÃO · o sistema numa moldura de aplicativo, com barra de ícones */
export function Demo() {
  const [tab, setTab] = useState<DemoTab>("central");

  useEffect(() => {
    const on = (e: Event) => setTab((e as CustomEvent<DemoTab>).detail);
    window.addEventListener(DEMO_TAB_EVENT, on);
    return () => window.removeEventListener(DEMO_TAB_EVENT, on);
  }, []);

  const cur = TABS.find((t) => t.id === tab)!;

  return (
    <Chapter
      id="demonstracao"
      theme="light"
      wide
      title="Veja funcionando."
      lead="Os números são fictícios, as contas são de verdade. Mude filtros, monte uma equipe, gere uma proposta."
      aside={<SimBadge className="self-start" />}
    >
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-white shadow-[0_50px_100px_-50px_rgba(17,20,24,0.45)]">
        {/* barra da janela */}
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <span className="font-display text-base italic">
            <span className="text-slog-blue">SLOG</span> <span className="text-slog-orange">ONE</span>
          </span>
          <span className="hidden text-sm text-muted sm:block">{cur.hint}</span>
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-surface-2" />
            <span className="h-2.5 w-2.5 rounded-full bg-surface-2" />
            <span className="h-2.5 w-2.5 rounded-full bg-slog-orange" />
          </span>
        </div>

        <div className="lg:grid lg:grid-cols-[212px_1fr]">
          <div role="tablist" aria-label="Áreas do sistema" aria-orientation="vertical" className="scroll-x flex gap-1 border-b border-line bg-ink p-2 lg:block lg:border-b-0 lg:p-3">
            <div className="flex gap-1 lg:sticky lg:top-[4.5rem] lg:flex-col">
            {TABS.map((t) => {
              const on = t.id === tab;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={on}
                  aria-controls="demo-panel"
                  onClick={() => setTab(t.id)}
                  className={`flex min-h-12 shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${
                    on ? "bg-slog-orange text-ink" : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon name={t.icon} size={20} />
                  {t.label}
                </button>
              );
            })}
            <p className="hidden px-3 pb-2 pt-6 text-xs leading-relaxed text-white/50 lg:block">Protótipo. Nada é enviado, cobrado ou liberado aqui.</p>
            </div>
          </div>

          <div id="demo-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="theme-light min-w-0 bg-background p-4 md:p-6">
            {tab === "central" && <Dashboard />}
            {tab === "pessoas" && <People />}
            {tab === "propostas" && <Commercial />}
            {tab === "operacao" && <Operations />}
            {tab === "receita" && <Revenue />}
            {tab === "ativos" && <Assets />}
          </div>
        </div>
      </div>
    </Chapter>
  );
}
