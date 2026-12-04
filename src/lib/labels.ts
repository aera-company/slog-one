import type { Modality, OperationStatus, ProfessionalStatus } from "./types";

export const OP_STATUS: Record<OperationStatus, { label: string; tone: "ok" | "warn" | "neutral" | "accent" }> = {
  planejamento: { label: "Planejamento", tone: "neutral" },
  mobilizacao: { label: "Mobilização", tone: "warn" },
  execucao: { label: "Em execução", tone: "ok" },
  relatorio: { label: "Relatório", tone: "accent" },
  medicao: { label: "Medição", tone: "accent" },
  faturamento: { label: "Faturamento", tone: "accent" },
  encerrada: { label: "Encerrada", tone: "neutral" },
};

export const MODALITY: Record<Modality, string> = {
  m3: "Por m³",
  diaria: "Diária",
  lump_sum: "Lump sum",
};

export const PRO_STATUS: Record<ProfessionalStatus, { label: string; tone: "ok" | "warn" | "neutral" | "accent" | "alert" }> = {
  mobilizado: { label: "Mobilizado", tone: "accent" },
  disponivel: { label: "Disponível", tone: "ok" },
  folga: { label: "Folga", tone: "neutral" },
  treinamento: { label: "Treinamento", tone: "warn" },
  indisponivel: { label: "Indisponível", tone: "neutral" },
};
