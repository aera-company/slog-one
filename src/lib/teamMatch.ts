/* ============================================================
   TEAM MATCH (demonstração) · lógica pura
   Elegível ≠ confirmado. Elegibilidade aqui = disponível + função +
   qualificações válidas até o fim da mobilização + descanso mínimo.
   Regras reais (requisitos por cliente, aptidão, descanso) a validar.
   Liberação final é sempre humana.
   ============================================================ */

import type { Professional, QualificationCode, Role } from "./types";

export type RoleRequirement = { role: Role; count: number; quals: QualificationCode[] };

export type Demand = {
  start: string; // YYYY-MM-DD
  days: number;
  requirements: RoleRequirement[];
  minRestDays: number;
};

export type Candidate = {
  pro: Professional;
  eligible: boolean;
  reasons: string[]; // motivos de exclusão
  notes: string[]; // observações positivas / alertas
  score: number;
};

export type RoleMatch = {
  requirement: RoleRequirement;
  ranked: Candidate[]; // elegíveis, melhor primeiro
  excluded: Candidate[];
  shortfall: number;
};

const DAY = 86_400_000;

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  return new Date(d.getTime() + days * DAY).toISOString().slice(0, 10);
}

export function daysBetween(fromIso: string, toIso: string): number {
  return Math.round((Date.parse(`${toIso}T12:00:00Z`) - Date.parse(`${fromIso}T12:00:00Z`)) / DAY);
}

export function formatShortDate(iso: string): string {
  const [, m, d] = iso.split("-");
  return `${d}/${m}`;
}

export function evaluate(pro: Professional, req: RoleRequirement, demand: Demand): Candidate {
  const end = addDays(demand.start, Math.max(0, demand.days - 1));
  const reasons: string[] = [];
  const notes: string[] = [];
  let score = 0;

  if (pro.status !== "disponivel") reasons.push(statusReason(pro));
  if (pro.role !== req.role) reasons.push("Função diferente");

  for (const code of req.quals) {
    const q = pro.qualifications.find((x) => x.code === code);
    if (!q) reasons.push(`Sem ${code}`);
    else if (q.expires < demand.start) reasons.push(`${code} vencido em ${formatShortDate(q.expires)}`);
    else if (q.expires < end) reasons.push(`${code} vence durante a mobilização (${formatShortDate(q.expires)})`);
    else {
      const margin = daysBetween(end, q.expires);
      score += Math.min(margin, 180) / 60; // validade folgada pesa pouco
      if (margin < 60) notes.push(`${code} vence em ${formatShortDate(q.expires)}`);
    }
  }

  if (pro.lastDemobilized) {
    const rest = daysBetween(pro.lastDemobilized, demand.start);
    if (rest < demand.minRestDays) reasons.push(`Descanso de ${rest} dia(s), mínimo ${demand.minRestDays}`);
    else score += Math.min(rest, 14) / 2;
  }

  if (pro.extras.length) {
    score += 2 * pro.extras.length;
    notes.push(...pro.extras);
  }

  return { pro, eligible: reasons.length === 0, reasons, notes, score: Math.round(score * 10) / 10 };
}

function statusReason(p: Professional): string {
  switch (p.status) {
    case "mobilizado":
      return `Mobilizado em ${p.operationId ?? "operação"}`;
    case "folga":
      return "Em folga";
    case "treinamento":
      return "Em treinamento";
    default:
      return "Indisponível";
  }
}

export function matchTeam(pros: Professional[], demand: Demand): RoleMatch[] {
  return demand.requirements.map((req) => {
    const pool = pros.filter((p) => p.role === req.role);
    const evaluated = pool.map((p) => evaluate(p, req, demand));
    const ranked = evaluated
      .filter((c) => c.eligible)
      .sort((a, b) => b.score - a.score || a.pro.name.localeCompare(b.pro.name, "pt-BR"));
    const excluded = evaluated.filter((c) => !c.eligible && c.pro.status === "disponivel");
    return { requirement: req, ranked, excluded, shortfall: Math.max(0, req.count - ranked.length) };
  });
}

/** Sugestão inicial: os N melhores elegíveis de cada função. */
export function suggestSelection(matches: RoleMatch[]): string[] {
  return matches.flatMap((m) => m.ranked.slice(0, m.requirement.count).map((c) => c.pro.id));
}

export type ExpiryAlert = {
  pro: Professional;
  code: QualificationCode;
  expires: string;
  daysLeft: number;
};

/** Qualificações vencidas ou que vencem na janela (aviso de 60 dias: regra a validar). */
export function expiringQualifications(pros: Professional[], todayIso: string, windowDays = 60): ExpiryAlert[] {
  const out: ExpiryAlert[] = [];
  for (const p of pros) {
    for (const q of p.qualifications) {
      const daysLeft = daysBetween(todayIso, q.expires);
      if (daysLeft <= windowDays) out.push({ pro: p, code: q.code, expires: q.expires, daysLeft });
    }
  }
  return out.sort((a, b) => a.daysLeft - b.daysLeft);
}
