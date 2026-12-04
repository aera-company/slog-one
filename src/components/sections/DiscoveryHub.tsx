"use client";

import { useState } from "react";
import { Chapter } from "@/components/ui/Chapter";
import { SessionToolbar } from "@/components/meeting/SessionToolbar";
import { Discovery } from "@/components/sections/Discovery";
import { DataRoom } from "@/components/sections/DataRoom";
import { useMeetingSession } from "@/lib/useMeetingSession";
import { dataroomProgress, discoveryProgress } from "@/lib/session";

/* 07 · DISCOVERY · perguntas e materiais num só lugar, com registro local */
export function DiscoveryHub() {
  const [tab, setTab] = useState<"perguntas" | "materiais">("perguntas");
  const { session } = useMeetingSession();
  const d = discoveryProgress(session);
  const r = dataroomProgress(session);
  const tabs = [
    { id: "perguntas" as const, label: "Perguntas", count: `${d.done}/${d.total}` },
    { id: "materiais" as const, label: "Materiais a pedir", count: `${r.done}/${r.total}` },
  ];
  return (
    <Chapter
      id="discovery"
      theme="light"
      title="Agora, a operação de verdade."
      lead="Peçam para a equipe mostrar uma operação do início ao fim. Aqui a gente registra respostas, responsáveis e o que precisamos receber."
    >
      <div className="flex flex-col gap-6">
        <SessionToolbar />
        <div role="tablist" aria-label="Discovery" className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`flex min-h-12 items-center gap-3 rounded-full px-5 text-sm font-semibold transition-colors ${
                tab === t.id ? "bg-ink text-white" : "border border-line-strong hover:bg-surface"
              }`}
            >
              {t.label}
              <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${tab === t.id ? "bg-white/20" : "bg-surface-2"}`}>{t.count}</span>
            </button>
          ))}
        </div>
        {tab === "perguntas" ? <Discovery /> : <DataRoom />}
      </div>
    </Chapter>
  );
}
