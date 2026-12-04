"use client";

import { useMemo, useState } from "react";
import { Stat, Tag } from "@/components/ui/primitives";
import { RECON_ITEMS, RECON_OPERATION } from "@/data/revenue";
import { reconRows, reconSummary, type ReconDecision } from "@/lib/reconciliation";
import { brl, num } from "@/lib/format";

const DECISIONS: { id: ReconDecision; label: string }[] = [
  { id: "em_revisao", label: "Em revisão" },
  { id: "elegivel", label: "Elegível (contrato)" },
  { id: "nao_elegivel", label: "Não elegível" },
];

/* 09 · REVENUE ASSURANCE · conciliação item a item com decisão humana */
export function Revenue() {
  const rows = useMemo(() => reconRows(RECON_ITEMS), []);
  const [decisions, setDecisions] = useState<Record<string, ReconDecision>>({});
  const s = reconSummary(rows, decisions);

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <span className="label-mono text-accent-text">{RECON_OPERATION.id}</span>
          <h3 className="text-xl font-semibold tracking-tight">
            {RECON_OPERATION.unit} · {RECON_OPERATION.service}
          </h3>
          <p className="text-sm text-muted">{RECON_OPERATION.status}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Stat value={brl(s.contracted)} label="Contratado" />
        <Stat value={brl(s.executed)} label="Executado estimável" hint="depende de elegibilidade contratual" />
        <Stat value={brl(s.measured)} label="Medido" />
        <Stat value={brl(s.gap)} label="Diferença executado × medido" tone="accent" />
      </div>

      <div className="mt-6 flex flex-wrap gap-2 text-sm">
        <Tag>Diárias {brl(s.gapByCategory.diarias)}</Tag>
        <Tag>Volume {brl(s.gapByCategory.volume)}</Tag>
        <Tag>Adicionais {brl(s.gapByCategory.adicional)}</Tag>
      </div>

      <div className="scroll-x mt-8 rounded-lg border border-line bg-surface">
        <table className="w-full min-w-[880px] text-left text-sm">
          <caption className="sr-only">Conciliação item a item</caption>
          <thead>
            <tr className="label-mono text-muted">
              <th scope="col" className="px-4 py-3 font-normal">Item</th>
              <th scope="col" className="px-4 py-3 text-right font-normal">Contratado</th>
              <th scope="col" className="px-4 py-3 text-right font-normal">Executado</th>
              <th scope="col" className="px-4 py-3 text-right font-normal">Medido</th>
              <th scope="col" className="px-4 py-3 text-right font-normal">Diferença</th>
              <th scope="col" className="px-4 py-3 font-normal">Decisão</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-line align-top">
                <td className="px-4 py-3">
                  <div className="font-medium">
                    {r.description} {r.unplanned && <Tag tone="warn" className="ml-1">Não previsto</Tag>}
                  </div>
                  <div className="text-xs text-muted">Evidência: {r.evidence}</div>
                </td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {num(r.contracted)} {r.unit}
                  <div className="text-xs text-muted">{brl(r.contractedValue)}</div>
                </td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {num(r.executed)} {r.unit}
                  <div className="text-xs text-muted">{brl(r.executedValue)}</div>
                </td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {num(r.measured)} {r.unit}
                  <div className="text-xs text-muted">{brl(r.measuredValue)}</div>
                </td>
                <td className={`px-4 py-3 text-right font-medium tabular-nums ${r.gapValue ? "text-accent-text" : "text-muted"}`}>
                  {r.gapValue ? brl(r.gapValue) : "·"}
                  {r.gapValue ? <div className="text-xs font-normal text-muted">{num(r.gapQty)} {r.unit}</div> : null}
                </td>
                <td className="px-4 py-3">
                  {r.gapValue ? (
                    <select
                      aria-label={`Decisão para ${r.description}`}
                      className="field min-w-44"
                      value={decisions[r.id] ?? "em_revisao"}
                      onChange={(e) => setDecisions((d) => ({ ...d, [r.id]: e.target.value as ReconDecision }))}
                    >
                      {DECISIONS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="text-muted">Conferido</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3" aria-live="polite">
        <div className="rounded-lg border border-line bg-surface p-4">
          <span className="label-mono text-muted">Em revisão</span>
          <div className="mt-1 text-2xl font-semibold tabular-nums">{brl(s.inReview)}</div>
        </div>
        <div className="rounded-lg border border-line bg-surface p-4">
          <span className="label-mono text-muted">Elegível para medição complementar</span>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-ok">{brl(s.eligible)}</div>
        </div>
        <div className="rounded-lg border border-line bg-surface p-4">
          <span className="label-mono text-muted">Não elegível</span>
          <div className="mt-1 text-2xl font-semibold tabular-nums">{brl(s.notEligible)}</div>
        </div>
      </div>
      <p className="mt-4 max-w-[80ch] text-xs leading-relaxed text-muted">
        A decisão é do comercial com base no contrato, na autorização do cliente e na evidência. Nenhum valor é enviado ao
        financeiro ou ao cliente nesta apresentação. Valores estimáveis dependem de elegibilidade contratual.
      </p>
    </>
  );
}
