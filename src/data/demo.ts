/* ============================================================
   DATASET DE DEMONSTRAÇÃO · 100% FICTÍCIO
   Nenhum nome, cliente, valor ou indicador representa a SLOG CLEAN.
   Todos os componentes da apresentação derivam daqui (master §05).
   Data de referência fixa para que alertas e prazos sejam estáveis.
   ============================================================ */

import type {
  Asset,
  Consumable,
  Operation,
  Professional,
  QualificationCode,
  Role,
} from "../lib/types";

export const DEMO_TODAY = "2026-12-08";
export const DEMO_NOTICE =
  "Dados 100% fictícios para demonstração. Não representam clientes, pessoas ou valores da SLOG CLEAN.";

export const ROLES: Record<Role, string> = {
  supervisor: "Supervisor",
  encarregado: "Encarregado",
  ajudante: "Ajudante operacional",
  resgatista: "Resgatista",
  tecnico_seguranca: "Técnico de segurança",
  operador_hidrojato: "Operador de hidrojato",
};

export const QUALIFICATIONS: Record<QualificationCode, string> = {
  CBSP: "CBSP · segurança em plataforma",
  ASO: "ASO · aptidão ocupacional",
  "NR-33": "NR-33 · espaço confinado",
  "NR-35": "NR-35 · trabalho em altura",
  IRATA: "IRATA · acesso por cordas",
  HIDROJATO: "Operação de hidrojato",
};

/* ------------------------------------------------------------
   OPERAÇÕES · 12 na carteira (4 offshore / 8 onshore)
   Mobilizados somam 26 (8 + 6 + 4 + 3 + 5).
   ------------------------------------------------------------ */
export const OPERATIONS: Operation[] = [
  {
    id: "DEMO-0042",
    client: "Cliente Demo A",
    unit: "FPSO Demo Alfa",
    setting: "offshore",
    service: "Limpeza de tanque",
    detail: "Tanque 15 · capacidade 200 m³",
    modality: "m3",
    status: "execucao",
    day: 12,
    totalDays: 30,
    team: 8,
    progress: 0.41,
  },
  {
    id: "DEMO-0039",
    client: "Cliente Demo B",
    unit: "Navio Demo Sirius",
    setting: "offshore",
    service: "Limpeza de tanque de água",
    detail: "Tanques 3 e 4 · relatório e certificado ao final",
    modality: "diaria",
    status: "execucao",
    day: 6,
    totalDays: 10,
    team: 6,
    progress: 0.58,
  },
  {
    id: "DEMO-0040",
    client: "Cliente Demo C",
    unit: "Terminal Demo Norte",
    setting: "onshore",
    service: "Desobstrução de linhas",
    detail: "Linha de sucção · 120 m",
    modality: "lump_sum",
    status: "execucao",
    day: 3,
    totalDays: 5,
    team: 4,
    progress: 0.62,
  },
  {
    id: "DEMO-0044",
    client: "Cliente Demo D",
    unit: "Planta Demo Leste",
    setting: "onshore",
    service: "Limpeza de dutos de ar e coifas",
    detail: "Bloco administrativo · 3 pavimentos",
    modality: "diaria",
    status: "mobilizacao",
    day: 0,
    totalDays: 8,
    team: 3,
    progress: 0.05,
  },
  {
    id: "DEMO-0045",
    client: "Cliente Demo A",
    unit: "Sonda Demo Atlas",
    setting: "offshore",
    service: "Acesso por cordas e resgate",
    detail: "Equipe de resgate em prontidão",
    modality: "diaria",
    status: "execucao",
    day: 9,
    totalDays: 21,
    team: 5,
    progress: 0.43,
  },
  {
    id: "DEMO-0046",
    client: "Cliente Demo E",
    unit: "FPSO Demo Vega",
    setting: "offshore",
    service: "Limpeza de tanque",
    detail: "Tanques de lama · escopo em definição",
    modality: "m3",
    status: "planejamento",
    day: 0,
    totalDays: 18,
    team: 0,
    progress: 0,
  },
  {
    id: "DEMO-0038",
    client: "Cliente Demo C",
    unit: "Terminal Demo Sul",
    setting: "onshore",
    service: "Limpeza de tanque",
    detail: "Tanque 2 · operação encerrada, em medição",
    modality: "m3",
    status: "medicao",
    day: 17,
    totalDays: 17,
    team: 0,
    progress: 1,
  },
  {
    id: "DEMO-0041",
    client: "Cliente Demo F",
    unit: "Planta Demo Oeste",
    setting: "onshore",
    service: "Limpeza de ETE",
    detail: "Relatório técnico em elaboração",
    modality: "lump_sum",
    status: "relatorio",
    day: 6,
    totalDays: 6,
    team: 0,
    progress: 1,
  },
  {
    id: "DEMO-0047",
    client: "Cliente Demo D",
    unit: "Planta Demo Leste",
    setting: "onshore",
    service: "Limpeza de silos",
    detail: "Proposta aprovada · aguardando PO",
    modality: "lump_sum",
    status: "planejamento",
    day: 0,
    totalDays: 7,
    team: 0,
    progress: 0,
  },
  {
    id: "DEMO-0036",
    client: "Cliente Demo B",
    unit: "Terminal Demo Norte",
    setting: "onshore",
    service: "Limpeza de tanque",
    detail: "Medição aceita · faturamento",
    modality: "m3",
    status: "faturamento",
    day: 12,
    totalDays: 12,
    team: 0,
    progress: 1,
  },
  {
    id: "DEMO-0037",
    client: "Cliente Demo F",
    unit: "Planta Demo Oeste",
    setting: "onshore",
    service: "Desobstrução de linhas",
    detail: "Encerrada",
    modality: "diaria",
    status: "encerrada",
    day: 4,
    totalDays: 4,
    team: 0,
    progress: 1,
  },
  {
    id: "DEMO-0048",
    client: "Cliente Demo E",
    unit: "Terminal Demo Sul",
    setting: "onshore",
    service: "Limpeza de tanque",
    detail: "Visita técnica agendada",
    modality: "m3",
    status: "planejamento",
    day: 0,
    totalDays: 10,
    team: 0,
    progress: 0,
  },
];

/* ------------------------------------------------------------
   PROFISSIONAIS · 42 (26 mobilizados, 12 disponíveis, 4 outras situações)
   Nomes inventados. Sem fotos. Validades relativas a DEMO_TODAY.
   ------------------------------------------------------------ */
type Seed = [
  name: string,
  role: Role,
  quals: Partial<Record<QualificationCode, string>>,
  extra?: string[],
];

const Q_OFF = (base: string): Partial<Record<QualificationCode, string>> => ({
  CBSP: base,
  ASO: "2027-05-30",
  "NR-33": "2027-08-14",
});

// 26 mobilizados, na ordem das equipes (0042:8, 0039:6, 0040:4, 0044:3, 0045:5)
const MOBILIZED: Seed[] = [
  ["Ricardo Almeida", "supervisor", { ...Q_OFF("2027-09-12"), "NR-35": "2027-03-20" }],
  ["Thiago Moura", "tecnico_seguranca", { ...Q_OFF("2027-06-01"), "NR-35": "2027-06-01" }],
  ["Marcos Teixeira", "operador_hidrojato", { ...Q_OFF("2027-02-11"), HIDROJATO: "2027-10-01" }],
  ["Paulo Rezende", "operador_hidrojato", { ...Q_OFF("2027-04-18"), HIDROJATO: "2027-07-22" }],
  ["André Fontes", "ajudante", { ...Q_OFF("2027-01-29") }],
  ["Bruno Cardoso", "ajudante", { ...Q_OFF("2027-07-07") }],
  ["Diego Sampaio", "ajudante", { ...Q_OFF("2026-12-30") }],
  ["Rafael Duarte", "resgatista", { ...Q_OFF("2027-05-05"), "NR-35": "2027-05-05", IRATA: "2027-11-30" }],
  ["Hugo Pacheco", "encarregado", { ...Q_OFF("2027-03-03"), "NR-35": "2027-03-03" }],
  ["Fábio Nogueira", "ajudante", { ...Q_OFF("2027-08-21") }],
  ["Lucas Barreto", "ajudante", { ...Q_OFF("2027-02-02") }],
  ["Mateus Viana", "ajudante", { ...Q_OFF("2027-09-09") }],
  ["Caio Lacerda", "tecnico_seguranca", { ...Q_OFF("2027-01-15"), "NR-35": "2027-01-15" }],
  ["Renato Prado", "resgatista", { ...Q_OFF("2027-06-28"), "NR-35": "2027-06-28", IRATA: "2027-04-10" }],
  ["Sérgio Matos", "encarregado", { ASO: "2027-04-02", "NR-33": "2027-04-02" }],
  ["Jonas Pereira", "ajudante", { ASO: "2027-03-14", "NR-33": "2027-03-14" }],
  ["Igor Campos", "ajudante", { ASO: "2027-02-27", "NR-33": "2027-02-27" }],
  ["Wesley Torres", "operador_hidrojato", { ASO: "2027-05-19", HIDROJATO: "2027-05-19" }],
  ["Vinícius Rocha", "encarregado", { ASO: "2027-06-06", "NR-35": "2027-06-06" }],
  ["Otávio Lima", "ajudante", { ASO: "2027-01-08", "NR-35": "2027-01-08" }],
  ["Gabriel Sena", "ajudante", { ASO: "2027-04-25", "NR-35": "2027-04-25" }],
  ["Henrique Bastos", "supervisor", { ...Q_OFF("2027-10-10"), "NR-35": "2027-10-10", IRATA: "2027-10-10" }],
  ["Leandro Alves", "resgatista", { ...Q_OFF("2027-03-30"), "NR-35": "2027-03-30", IRATA: "2027-03-30" }],
  ["Murilo Farias", "resgatista", { ...Q_OFF("2027-07-17"), "NR-35": "2027-07-17", IRATA: "2027-07-17" }],
  ["Rodrigo Pires", "resgatista", { ...Q_OFF("2027-02-20"), "NR-35": "2027-02-20", IRATA: "2026-12-28" }],
  ["Elias Costa", "tecnico_seguranca", { ...Q_OFF("2027-08-08"), "NR-35": "2027-08-08" }],
];

const TEAM_ORDER: [string, number][] = [
  ["DEMO-0042", 8],
  ["DEMO-0039", 6],
  ["DEMO-0040", 4],
  ["DEMO-0044", 3],
  ["DEMO-0045", 5],
];

// 12 disponíveis: desenhados para o Team Match ter elegíveis E exclusões explicáveis.
const AVAILABLE: Seed[] = [
  ["Fernando Ribeiro", "supervisor", { ...Q_OFF("2027-08-30"), "NR-35": "2027-08-30" }],
  ["Gustavo Mendes", "supervisor", { CBSP: "2026-12-11", ASO: "2027-03-01", "NR-33": "2027-03-01" }],
  ["Alexandre Brito", "tecnico_seguranca", { ...Q_OFF("2027-06-15"), "NR-35": "2027-06-15" }, ["Técnico de enfermagem em formação"]],
  ["Daniel Freitas", "ajudante", { ...Q_OFF("2027-05-20") }],
  ["Eduardo Siqueira", "ajudante", { ...Q_OFF("2027-01-26") }, ["Técnico em mecânica"]],
  ["Fabrício Antunes", "ajudante", { CBSP: "2026-11-20", ASO: "2027-02-10", "NR-33": "2027-02-10" }],
  ["Júlio Martins", "ajudante", { ...Q_OFF("2027-07-12"), "NR-33": "2026-12-12" }],
  ["Kleber Rangel", "ajudante", { ...Q_OFF("2027-04-04") }],
  ["Moisés Tavares", "resgatista", { ...Q_OFF("2027-09-01"), "NR-35": "2027-09-01", IRATA: "2027-09-01" }, ["Socorrista"]],
  ["Nelson Queiroz", "resgatista", { ...Q_OFF("2027-03-18"), "NR-35": "2027-03-18", IRATA: "2026-10-30" }],
  ["Ottoni Reis", "operador_hidrojato", { ...Q_OFF("2027-02-14"), HIDROJATO: "2027-02-14" }],
  ["Patrick Luz", "ajudante", { ASO: "2027-06-30", "NR-35": "2027-06-30" }],
];

// descanso: data da última desmobilização (regra de descanso a validar com RH/QHSE)
const AVAILABLE_LAST_DEMOB = [
  "2026-11-30", "2026-11-24", "2026-12-01", "2026-11-28", "2026-11-19", "2026-12-02",
  "2026-11-26", "2026-12-07", "2026-11-21", "2026-11-29", "2026-11-25", "2026-12-03",
];

const OTHERS: [Seed, Professional["status"], string][] = [
  [["Roberto Galvão", "ajudante", { ...Q_OFF("2027-06-22") }], "folga", "Retorno em 12/12"],
  [["Saulo Menezes", "operador_hidrojato", { ...Q_OFF("2027-01-05"), HIDROJATO: "2027-01-05" }], "folga", "Retorno em 10/12"],
  [["Túlio Valente", "ajudante", { ASO: "2027-02-18" }], "treinamento", "Em formação NR-33"],
  [["Ulisses Prates", "encarregado", { ...Q_OFF("2027-04-15") }], "indisponivel", "Indisponível até 15/12"],
];

function toQuals(q: Partial<Record<QualificationCode, string>>) {
  return (Object.entries(q) as [QualificationCode, string][]).map(([code, expires]) => ({
    code,
    expires,
  }));
}

function buildProfessionals(): Professional[] {
  const list: Professional[] = [];
  let n = 1;
  let cursor = 0;
  for (const [opId, size] of TEAM_ORDER) {
    for (let i = 0; i < size; i++) {
      const [name, role, quals, extra] = MOBILIZED[cursor++];
      list.push({
        id: `COL-${String(n++).padStart(3, "0")}`,
        name,
        role,
        status: "mobilizado",
        operationId: opId,
        qualifications: toQuals(quals),
        extras: extra ?? [],
        note: `Em ${opId}`,
      });
    }
  }
  AVAILABLE.forEach(([name, role, quals, extra], i) => {
    list.push({
      id: `COL-${String(n++).padStart(3, "0")}`,
      name,
      role,
      status: "disponivel",
      qualifications: toQuals(quals),
      extras: extra ?? [],
      lastDemobilized: AVAILABLE_LAST_DEMOB[i],
      note: "Base Rio de Janeiro",
    });
  });
  OTHERS.forEach(([[name, role, quals, extra], status, note]) => {
    list.push({
      id: `COL-${String(n++).padStart(3, "0")}`,
      name,
      role,
      status,
      qualifications: toQuals(quals),
      extras: extra ?? [],
      note,
    });
  });
  return list;
}

export const PROFESSIONALS: Professional[] = buildProfessionals();

/* ------------------------------------------------------------
   OPERAÇÃO EM DESTAQUE · DEMO-0042 (dia 12 de 30, equipe de 8)
   ------------------------------------------------------------ */
export const FEATURED_OPERATION_ID = "DEMO-0042";

export type OsEvent = { time: string; label: string; kind: "logistica" | "seguranca" | "execucao" | "registro" };

export const DAILY_OS: { day: number; date: string; removedM3: number; events: OsEvent[]; note?: string }[] = [
  {
    day: 10,
    date: "2026-12-06",
    removedM3: 9.5,
    events: [
      { time: "06:40", label: "Embarque da equipe na lancha", kind: "logistica" },
      { time: "07:55", label: "Chegada à unidade e briefing", kind: "logistica" },
      { time: "08:20", label: "Abertura de PT e checagem de gases", kind: "seguranca" },
      { time: "08:50", label: "Remoção de borra · seção de popa", kind: "execucao" },
      { time: "16:30", label: "Fechamento da PT", kind: "seguranca" },
      { time: "17:10", label: "OS diária registrada e enviada para revisão", kind: "registro" },
    ],
  },
  {
    day: 11,
    date: "2026-12-07",
    removedM3: 8.0,
    events: [
      { time: "06:40", label: "Embarque da equipe na lancha", kind: "logistica" },
      { time: "08:00", label: "Chegada à unidade e briefing", kind: "logistica" },
      { time: "08:25", label: "Abertura de PT e checagem de gases", kind: "seguranca" },
      { time: "09:10", label: "Hidrojateamento das anteparas", kind: "execucao" },
      { time: "13:40", label: "Parada por condição climática (registrada)", kind: "seguranca" },
      { time: "15:05", label: "Retomada e remoção de resíduo", kind: "execucao" },
      { time: "17:20", label: "OS diária registrada", kind: "registro" },
    ],
    note: "Parada climática pode ter regra de cobrança própria (a validar no contrato).",
  },
  {
    day: 12,
    date: "2026-12-08",
    removedM3: 7.5,
    events: [
      { time: "06:40", label: "Embarque da equipe na lancha", kind: "logistica" },
      { time: "07:50", label: "Chegada à unidade e briefing", kind: "logistica" },
      { time: "08:15", label: "Abertura de PT e checagem de gases", kind: "seguranca" },
      { time: "08:45", label: "Remoção de borra · seção central", kind: "execucao" },
      { time: "11:30", label: "Desobstrução de linha de sucção (não prevista)", kind: "execucao" },
      { time: "16:40", label: "Fechamento da PT", kind: "seguranca" },
      { time: "17:15", label: "OS diária em preenchimento", kind: "registro" },
    ],
    note: "Atividade não prevista entra na fila de revisão comercial. Não é cobrança automática.",
  },
];

export const FEATURED_REMOVED_TO_DATE_M3 = 82.5;

/* ------------------------------------------------------------
   ATIVOS · ficha do hidrojato conforme master (R$ 50 mil, 1.248 h, 34 operações)
   ------------------------------------------------------------ */
export const ASSETS: Asset[] = [
  {
    tag: "DEMO-HJ-001",
    name: "Hidrojato de ultra alta pressão",
    category: "Hidrojateamento",
    value: 50000,
    hours: 1248,
    operations: 34,
    location: "DEMO-0042 · FPSO Demo Alfa",
    status: "em_operacao",
    nextMaintenance: "2026-12-20",
    maintenanceEveryHours: 300,
    lastServiceHours: 1000,
    condition: "Bom",
    history: [
      { date: "2026-11-26", label: "Saída para DEMO-0042", kind: "movimento" },
      { date: "2026-11-24", label: "Preventiva 1.000 h registrada · troca de vedações", kind: "manutencao" },
      { date: "2026-11-05", label: "Retorno de DEMO-0031 · inspeção visual sem avarias", kind: "inspecao" },
      { date: "2026-10-14", label: "Saída para DEMO-0031", kind: "movimento" },
    ],
  },
  {
    tag: "DEMO-CP-003",
    name: "Compressor de ar 750 pcm",
    category: "Ar comprimido",
    value: 38000,
    hours: 2310,
    operations: 41,
    location: "Base",
    status: "base",
    nextMaintenance: "2026-11-30",
    maintenanceEveryHours: 500,
    lastServiceHours: 1800,
    condition: "Atenção",
    history: [
      { date: "2026-11-30", label: "Preventiva prevista · sem registro", kind: "alerta" },
      { date: "2026-11-18", label: "Retorno de DEMO-0035 · relato de perda de pressão", kind: "inspecao" },
      { date: "2026-10-02", label: "Saída para DEMO-0035", kind: "movimento" },
    ],
  },
  {
    tag: "DEMO-BP-004",
    name: "Bomba pneumática de diafragma 3\"",
    category: "Bombeamento",
    value: 14500,
    hours: 960,
    operations: 22,
    location: "DEMO-0040 · Terminal Demo Norte",
    status: "em_operacao",
    nextMaintenance: "2027-01-18",
    maintenanceEveryHours: 300,
    lastServiceHours: 900,
    condition: "Bom",
    history: [
      { date: "2026-12-05", label: "Saída para DEMO-0040", kind: "movimento" },
      { date: "2026-11-12", label: "Troca de diafragmas registrada", kind: "manutencao" },
    ],
  },
  {
    tag: "DEMO-EX-002",
    name: "Exaustor para espaço confinado",
    category: "Ventilação",
    value: 9800,
    hours: 1540,
    operations: 29,
    location: "DEMO-0042 · FPSO Demo Alfa",
    status: "em_operacao",
    nextMaintenance: "2027-02-02",
    maintenanceEveryHours: 400,
    lastServiceHours: 1200,
    condition: "Bom",
    history: [{ date: "2026-11-26", label: "Saída para DEMO-0042", kind: "movimento" }],
  },
  {
    tag: "DEMO-DG-001",
    name: "Detector multigás",
    category: "Segurança",
    value: 7200,
    hours: 0,
    operations: 48,
    location: "DEMO-0042 · FPSO Demo Alfa",
    status: "em_operacao",
    nextMaintenance: "2026-12-15",
    maintenanceEveryHours: 0,
    lastServiceHours: 0,
    condition: "Calibração próxima",
    history: [
      { date: "2026-11-26", label: "Saída para DEMO-0042", kind: "movimento" },
      { date: "2026-06-15", label: "Calibração registrada (validade 6 meses)", kind: "manutencao" },
    ],
  },
  {
    tag: "DEMO-KR-002",
    name: "Kit de resgate em altura",
    category: "Resgate",
    value: 12600,
    hours: 0,
    operations: 19,
    location: "DEMO-0045 · Sonda Demo Atlas",
    status: "em_operacao",
    nextMaintenance: "2027-03-10",
    maintenanceEveryHours: 0,
    lastServiceHours: 0,
    condition: "Bom",
    history: [{ date: "2026-11-29", label: "Saída para DEMO-0045 com checklist", kind: "movimento" }],
  },
];

/* ------------------------------------------------------------
   CONSUMÍVEIS · base para perguntas do SLOG AI (P1, estoque simples)
   ------------------------------------------------------------ */
export const CONSUMABLES: Consumable[] = [
  { item: "Macacão descartável (Tyvek)", unit: "un", stock: 96, minimum: 120, monthly: { "2026-10": 164, "2026-11": 186 } },
  { item: "Luva nitrílica", unit: "caixa", stock: 58, minimum: 40, monthly: { "2026-10": 37, "2026-11": 42 } },
  { item: "Filtro para respirador", unit: "par", stock: 64, minimum: 50, monthly: { "2026-10": 51, "2026-11": 55 } },
];

/* ------------------------------------------------------------
   SÉRIE MENSAL FICTÍCIA para os gráficos da Central (R$ mil).
   Ilustra o tipo de leitura que o sistema daria; não é histórico real.
   ------------------------------------------------------------ */
export const MONTHLY = [
  { m: "Jul", executado: 612, medido: 590, propostas: 14, aprovadas: 6, emCampo: 3 },
  { m: "Ago", executado: 684, medido: 651, propostas: 17, aprovadas: 8, emCampo: 4 },
  { m: "Set", executado: 655, medido: 640, propostas: 15, aprovadas: 7, emCampo: 4 },
  { m: "Out", executado: 742, medido: 701, propostas: 21, aprovadas: 10, emCampo: 5 },
  { m: "Nov", executado: 798, medido: 760, propostas: 19, aprovadas: 9, emCampo: 6 },
  { m: "Dez", executado: 731, medido: 688, propostas: 16, aprovadas: 7, emCampo: 5 },
];
