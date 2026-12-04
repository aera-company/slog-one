/* Tipos compartilhados da apresentação. Sem enums (compatível com
   type stripping do Node nos testes). */

export type Role =
  | "supervisor"
  | "encarregado"
  | "ajudante"
  | "resgatista"
  | "tecnico_seguranca"
  | "operador_hidrojato";

export type QualificationCode = "CBSP" | "ASO" | "NR-33" | "NR-35" | "IRATA" | "HIDROJATO";

export type Qualification = { code: QualificationCode; expires: string };

export type ProfessionalStatus = "mobilizado" | "disponivel" | "folga" | "treinamento" | "indisponivel";

export type Professional = {
  id: string;
  name: string;
  role: Role;
  status: ProfessionalStatus;
  operationId?: string;
  qualifications: Qualification[];
  extras: string[];
  lastDemobilized?: string;
  note?: string;
};

export type Modality = "m3" | "diaria" | "lump_sum";

export type OperationStatus =
  | "planejamento"
  | "mobilizacao"
  | "execucao"
  | "relatorio"
  | "medicao"
  | "faturamento"
  | "encerrada";

export type Operation = {
  id: string;
  client: string;
  unit: string;
  setting: "offshore" | "onshore";
  service: string;
  detail: string;
  modality: Modality;
  status: OperationStatus;
  day: number;
  totalDays: number;
  team: number;
  progress: number;
};

export type AssetEvent = {
  date: string;
  label: string;
  kind: "movimento" | "manutencao" | "inspecao" | "alerta";
};

export type Asset = {
  tag: string;
  name: string;
  category: string;
  value: number;
  hours: number;
  operations: number;
  location: string;
  status: "em_operacao" | "base" | "manutencao";
  nextMaintenance: string;
  maintenanceEveryHours: number;
  lastServiceHours: number;
  condition: string;
  history: AssetEvent[];
};

export type Consumable = {
  item: string;
  unit: string;
  stock: number;
  minimum: number;
  monthly: Record<string, number>;
};
