/* ============================================================
   REVENUE ASSURANCE · conciliação item a item (lógica pura)
   ============================================================ */

import type { ReconItem } from "../data/revenue";

/** Decisão humana sobre cada divergência. Nada é cobrado automaticamente. */
export type ReconDecision = "em_revisao" | "elegivel" | "nao_elegivel";

export type ReconRow = ReconItem & {
  contractedValue: number;
  executedValue: number;
  measuredValue: number;
  gapValue: number; // executado estimável - medido
  gapQty: number;
};

const r2 = (n: number) => Math.round(n * 100) / 100;

export function reconRows(items: ReconItem[]): ReconRow[] {
  return items.map((i) => {
    const contractedValue = r2(i.contracted * i.unitPrice);
    const executedValue = r2(i.executed * i.unitPrice);
    const measuredValue = r2(i.measured * i.unitPrice);
    return {
      ...i,
      contractedValue,
      executedValue,
      measuredValue,
      gapValue: r2(executedValue - measuredValue),
      gapQty: r2(i.executed - i.measured),
    };
  });
}

export type ReconSummary = {
  contracted: number;
  executed: number;
  measured: number;
  gap: number;
  gapByCategory: Record<ReconItem["category"], number>;
  eligible: number;
  inReview: number;
  notEligible: number;
  divergentCount: number;
};

export function reconSummary(rows: ReconRow[], decisions: Record<string, ReconDecision>): ReconSummary {
  const gapByCategory: ReconSummary["gapByCategory"] = { diarias: 0, volume: 0, adicional: 0, fixo: 0 };
  let contracted = 0,
    executed = 0,
    measured = 0,
    eligible = 0,
    inReview = 0,
    notEligible = 0,
    divergentCount = 0;
  for (const r of rows) {
    contracted += r.contractedValue;
    executed += r.executedValue;
    measured += r.measuredValue;
    if (r.gapValue !== 0) {
      divergentCount++;
      gapByCategory[r.category] = r2(gapByCategory[r.category] + r.gapValue);
      const d = decisions[r.id] ?? "em_revisao";
      if (d === "elegivel") eligible += r.gapValue;
      else if (d === "nao_elegivel") notEligible += r.gapValue;
      else inReview += r.gapValue;
    }
  }
  return {
    contracted: r2(contracted),
    executed: r2(executed),
    measured: r2(measured),
    gap: r2(executed - measured),
    gapByCategory,
    eligible: r2(eligible),
    inReview: r2(inReview),
    notEligible: r2(notEligible),
    divergentCount,
  };
}
