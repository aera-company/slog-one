import type { Demand } from "../lib/teamMatch";

/* Demanda emergencial do cenário principal (master §05, base 19:55–23:47).
   Sábado 12/12 à noite: cliente demo pede equipe para embarque no domingo. */
export const EMERGENCY_DEMAND: Demand = {
  start: "2026-12-13",
  days: 7,
  minRestDays: 2,
  requirements: [
    { role: "supervisor", count: 1, quals: ["CBSP", "ASO", "NR-33"] },
    { role: "tecnico_seguranca", count: 1, quals: ["CBSP", "ASO", "NR-33"] },
    { role: "ajudante", count: 3, quals: ["CBSP", "ASO", "NR-33"] },
    { role: "resgatista", count: 1, quals: ["CBSP", "ASO", "NR-35", "IRATA"] },
  ],
};

export const EMERGENCY_CONTEXT = {
  receivedAt: "Sábado, 12/12 · 19:40",
  client: "Cliente Demo A",
  unit: "FPSO Demo Alfa",
  request: "Equipe para limpeza de tanque em espaço confinado. Embarque domingo, 06:00. Estimativa de 7 dias.",
};
