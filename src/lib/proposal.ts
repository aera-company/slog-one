/* ============================================================
   GERADOR DE PROPOSTA (simulação) · m³ / diária / lump sum
   Lógica pura. Recebe a tabela do cliente por parâmetro.
   ============================================================ */

import type { PriceTable, Residue } from "../data/pricing";
import type { Modality, Role } from "./types";

export type Crew = Partial<Record<Role, number>>;

export type ProposalInput = {
  table: PriceTable;
  service: string;
  setting: "offshore" | "onshore";
  modality: Modality;
  volumeM3: number;
  residue: Residue;
  days: number;
  crew: Crew;
  includeReport: boolean;
  contingencyPct: number;
};

export type ProposalLine = {
  description: string;
  qty: number;
  unit: string;
  unitPrice: number;
  total: number;
};

export type ProposalResult = {
  lines: ProposalLine[];
  total: number;
  /** Composição interna de referência do lump sum (não vai para o cliente). */
  internalReference?: { lines: ProposalLine[]; subtotal: number; contingency: number };
  assumptions: string[];
  warnings: string[];
};

const ROLE_LABEL: Record<Role, string> = {
  supervisor: "Supervisor",
  encarregado: "Encarregado",
  ajudante: "Ajudante operacional",
  resgatista: "Resgatista",
  tecnico_seguranca: "Técnico de segurança",
  operador_hidrojato: "Operador de hidrojato",
};

const round2 = (n: number) => Math.round(n * 100) / 100;

function line(description: string, qty: number, unit: string, unitPrice: number): ProposalLine {
  return { description, qty, unit, unitPrice, total: round2(qty * unitPrice) };
}

export function crewSize(crew: Crew): number {
  return Object.values(crew).reduce<number>((a, b) => a + (b ?? 0), 0);
}

function crewLines(input: ProposalInput): ProposalLine[] {
  const out: ProposalLine[] = [];
  for (const [role, count] of Object.entries(input.crew) as [Role, number][]) {
    if (!count || count <= 0) continue;
    out.push(
      line(`Diária · ${ROLE_LABEL[role]} (${count} × ${input.days} dias)`, count * input.days, "diária", input.table.dailyByRole[role]),
    );
  }
  return out;
}

/** Arredonda para cima ao múltiplo de 500 (preço global redondo). */
export function roundUpTo(value: number, step = 500): number {
  return Math.ceil(value / step) * step;
}

export function buildProposal(input: ProposalInput): ProposalResult {
  const { table, setting, modality } = input;
  const warnings: string[] = [];
  const assumptions: string[] = [
    "Valores da tabela fictícia do cliente selecionado.",
    "Impostos, mínimos, standby e adicionais não aplicados: regras a confirmar com o comercial.",
  ];
  const mobilization = line(
    `Mobilização e desmobilização (${setting})`,
    1,
    "vb",
    table.mobilization[setting],
  );
  const report = input.includeReport ? line("Relatório técnico e certificado", 1, "vb", table.report) : null;

  if (input.days <= 0 && modality !== "m3") warnings.push("Informe a quantidade de dias.");
  if (crewSize(input.crew) === 0 && modality !== "m3") warnings.push("Defina a composição da equipe.");
  if (input.volumeM3 <= 0 && modality === "m3") warnings.push("Informe o volume estimado em m³.");

  if (modality === "m3") {
    const lines = [
      mobilization,
      line(`${input.service} · por m³ (${residueLabel(input.residue)})`, round2(input.volumeM3), "m³", table.perM3[input.residue]),
    ];
    if (report) lines.push(report);
    assumptions.push("Cobrança por volume medido. Capacidade nominal do tanque não é volume cobrável.");
    return { lines, total: sum(lines), assumptions, warnings };
  }

  if (modality === "diaria") {
    const lines = [mobilization, ...crewLines(input)];
    if (report) lines.push(report);
    assumptions.push("Diárias contadas por profissional mobilizado. Critério de standby a validar.");
    return { lines, total: sum(lines), assumptions, warnings };
  }

  // lump sum: composição interna de referência + contingência, preço global arredondado
  const internal = [mobilization, ...crewLines(input)];
  if (input.volumeM3 > 0) {
    internal.push(line(`Referência de volume (${residueLabel(input.residue)})`, round2(input.volumeM3), "m³", table.perM3[input.residue] * 0.35));
  }
  if (report) internal.push(report);
  const subtotal = sum(internal);
  const contingency = round2((subtotal * Math.max(0, input.contingencyPct)) / 100);
  const global = roundUpTo(subtotal + contingency);
  assumptions.push("Preço global fechado. A composição interna serve só para conferência e não vai para o cliente.");
  return {
    lines: [line(`${input.service} · preço global (lump sum)`, 1, "vb", global)],
    total: global,
    internalReference: { lines: internal, subtotal, contingency },
    assumptions,
    warnings,
  };
}

function residueLabel(r: Residue): string {
  return r === "agua" ? "água" : r === "lama" ? "lama" : "oleoso";
}

function sum(lines: ProposalLine[]): number {
  return round2(lines.reduce((a, l) => a + l.total, 0));
}
