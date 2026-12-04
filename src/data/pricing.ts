/* ============================================================
   TABELAS DE PREÇO FICTÍCIAS POR CLIENTE (demonstração)
   Não são preços da SLOG CLEAN nem da AERA. Regras reais de mínimos,
   impostos, standby e adicionais ainda serão levantadas (master §04).
   ============================================================ */

import type { Role } from "../lib/types";

export type Residue = "agua" | "lama" | "oleosa";

export type PriceTable = {
  clientId: string;
  client: string;
  perM3: Record<Residue, number>;
  dailyByRole: Record<Role, number>;
  mobilization: { offshore: number; onshore: number };
  report: number;
};

export const RESIDUES: Record<Residue, string> = {
  agua: "Água / lavagem",
  lama: "Lama / borra",
  oleosa: "Resíduo oleoso",
};

export const SERVICES = [
  "Limpeza de tanque",
  "Limpeza de tanque de água",
  "Limpeza de silos",
  "Desobstrução de linhas",
  "Limpeza de dutos de ar e coifas",
  "Acesso por cordas e resgate",
] as const;

const DAILY_BASE: Record<Role, number> = {
  supervisor: 1450,
  encarregado: 1100,
  ajudante: 720,
  resgatista: 980,
  tecnico_seguranca: 1050,
  operador_hidrojato: 940,
};

function scaleDaily(f: number): Record<Role, number> {
  const out = {} as Record<Role, number>;
  for (const [k, v] of Object.entries(DAILY_BASE) as [Role, number][]) out[k] = Math.round((v * f) / 10) * 10;
  return out;
}

export const PRICE_TABLES: PriceTable[] = [
  {
    clientId: "demo-a",
    client: "Cliente Demo A",
    perM3: { agua: 380, lama: 600, oleosa: 720 },
    dailyByRole: scaleDaily(1.0),
    mobilization: { offshore: 20000, onshore: 8000 },
    report: 3000,
  },
  {
    clientId: "demo-b",
    client: "Cliente Demo B",
    perM3: { agua: 360, lama: 570, oleosa: 690 },
    dailyByRole: scaleDaily(0.96),
    mobilization: { offshore: 18500, onshore: 7500 },
    report: 2800,
  },
  {
    clientId: "demo-c",
    client: "Cliente Demo C",
    perM3: { agua: 400, lama: 630, oleosa: 760 },
    dailyByRole: scaleDaily(1.05),
    mobilization: { offshore: 21500, onshore: 8500 },
    report: 3200,
  },
];
