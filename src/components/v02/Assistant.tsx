"use client";

import { useState } from "react";
import { ASSETS, CONSUMABLES, DEMO_TODAY, OPERATIONS, PROFESSIONALS, QUALIFICATIONS } from "@/data/demo";
import { RECON_ITEMS } from "@/data/revenue";
import { daysBetween, expiringQualifications, formatShortDate } from "@/lib/teamMatch";
import { reconRows, reconSummary } from "@/lib/reconciliation";
import { brl, dateBR } from "@/lib/format";

/* ASSISTENTE · consultas de exemplo com origem citada.
   Simulação roteirizada: as respostas são calculadas do conjunto de
   demonstração. Não há modelo de IA nem envio de dados. */
type Answer = { q: string; text: string; source: string };

const QUERIES: { q: string; run: () => { text: string; source: string } }[] = [
  {
    q: "Quais operações estão em execução?",
    run: () => {
      const ex = OPERATIONS.filter((o) => o.status === "execucao");
      return { text: `${ex.length} operações em execução: ${ex.map((o) => `${o.id} (${o.unit}, dia ${o.day} de ${o.totalDays})`).join("; ")}.`, source: "Operações · ordens de serviço diárias" };
    },
  },
  {
    q: "Quais treinamentos vencem em 60 dias?",
    run: () => {
      const al = expiringQualifications(PROFESSIONALS, DEMO_TODAY, 60);
      const exp = al.filter((x) => x.daysLeft < 0).length;
      const next = al
        .filter((x) => x.daysLeft >= 0)
        .slice(0, 3)
        .map((x) => `${x.pro.name}, ${QUALIFICATIONS[x.code].split(" ·")[0]} em ${formatShortDate(x.expires)}`)
        .join("; ");
      return { text: `${al.length} qualificações vencidas ou a vencer em 60 dias, das quais ${exp} já vencidas. Próximas: ${next}.`, source: "Pessoas · matriz de treinamentos" };
    },
  },
  {
    q: "Qual o valor executado ainda não medido?",
    run: () => {
      const s = reconSummary(reconRows(RECON_ITEMS), {});
      return {
        text: `${brl(s.gap)} na operação DEMO-0038: ${brl(s.gapByCategory.diarias)} em diárias, ${brl(s.gapByCategory.volume)} em volume e ${brl(s.gapByCategory.adicional)} em serviço não previsto. Os valores dependem de elegibilidade contratual.`,
        source: "Receita · conferência item a item",
      };
    },
  },
  {
    q: "Qual a situação do hidrojato DEMO-HJ-001?",
    run: () => {
      const h = ASSETS[0];
      return { text: `${h.hours} horas de uso em ${h.operations} operações. Localização atual: ${h.location}. Preventiva prevista para ${dateBR(h.nextMaintenance)}, em ${daysBetween(DEMO_TODAY, h.nextMaintenance)} dias.`, source: "Equipamentos · ficha do ativo" };
    },
  },
  {
    q: "Qual o consumo de macacão descartável em novembro?",
    run: () => {
      const t = CONSUMABLES[0];
      return { text: `${t.monthly["2026-11"]} unidades em novembro e ${t.monthly["2026-10"]} em outubro. Estoque atual de ${t.stock}, abaixo do mínimo de ${t.minimum}.`, source: "Estoque e compras · consumo por operação" };
    },
  },
];

export function Assistant() {
  const [log, setLog] = useState<Answer[]>([]);
  const ask = (i: number) => {
    const r = QUERIES[i].run();
    setLog((l) => [{ q: QUERIES[i].q, ...r }, ...l.filter((x) => x.q !== QUERIES[i].q)]);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr]">
      <div className="flex flex-col gap-4 rounded-[14px] border border-line bg-surface p-5">
        <div>
          <h3 className="text-[28px] font-light tracking-[-0.025em]">Assistente</h3>
          <p className="mt-1 text-[13px] leading-relaxed text-muted">Consultas em linguagem natural sobre a operação. Cada resposta cita a origem do dado.</p>
        </div>
        <ul className="flex flex-col gap-2">
          {QUERIES.map((x, i) => (
            <li key={x.q}>
              <button type="button" onClick={() => ask(i)} className="flex min-h-12 w-full items-center justify-between gap-3 rounded-full border border-line-strong px-5 text-left text-sm transition-colors hover:bg-[#fbfcfc]">
                {x.q}
                <span aria-hidden>→</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-auto text-xs leading-relaxed text-muted">Simulação roteirizada sobre dados de demonstração. Consultas livres, voz e ações fazem parte da etapa 4, com revisão humana.</p>
      </div>

      <div className="relative min-h-[380px] overflow-hidden rounded-[14px] border border-line bg-[#fbfcfc] p-5" aria-live="polite">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(255,92,0,.16), rgba(255,92,0,0))" }} />
        <p className="v2-mono relative text-xs text-muted">Registro de consultas</p>
        {log.length === 0 ? (
          <p className="relative mt-16 max-w-[32ch] text-2xl font-light leading-snug tracking-[-0.02em] text-muted">Selecione uma consulta para ver a resposta e a origem.</p>
        ) : (
          <ol className="relative mt-4 flex flex-col divide-y divide-line">
            {log.map((a) => (
              <li key={a.q} className="py-4 first:pt-1">
                <p className="text-sm text-muted">{a.q}</p>
                <p className="mt-2 text-[17px] leading-relaxed">{a.text}</p>
                <p className="v2-mono mt-3 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[11px] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
                  Origem: {a.source}
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
