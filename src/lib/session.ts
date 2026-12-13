/* ============================================================
   SESSÃO DE REUNIÃO · Discovery + Data Room
   Lógica pura (sem DOM): estado inicial, migração, validação de
   importação e exportação em Markdown/CSV/JSON. Os catálogos entram
   por parâmetro para manter o módulo testável com `node --test`.
   ============================================================ */

import type {
  DataRoomItem,
  Department,
  DiscoveryQuestion,
} from "../data/discovery";

export const SESSION_SCHEMA = "slog-one.meeting-session";
export const SESSION_VERSION = 1;
export const STORAGE_KEY = "slog-one:session:v1";

export const DISCOVERY_STATUS_IDS = ["pendente", "em_discussao", "validado", "nao_aplicavel"] as const;
export const DATAROOM_STATUS_IDS = ["a_solicitar", "solicitado", "recebido", "em_analise", "nao_aplicavel"] as const;
export const PRIORITY_IDS = ["", "alta", "media", "baixa"] as const;

export type DiscoveryStatus = (typeof DISCOVERY_STATUS_IDS)[number];
export type DataRoomStatus = (typeof DATAROOM_STATUS_IDS)[number];
export type Priority = (typeof PRIORITY_IDS)[number];

export type DiscoveryEntry = {
  status: DiscoveryStatus;
  answer: string;
  notes: string;
  owner: string;
  priority: Priority;
  nextStep: string;
  updatedAt: string;
};

export type DataRoomEntry = {
  status: DataRoomStatus;
  owner: string;
  due: string;
  notes: string;
  updatedAt: string;
};

export type MeetingSession = {
  schema: typeof SESSION_SCHEMA;
  version: number;
  createdAt: string;
  updatedAt: string;
  meeting: { title: string; date: string; notes: string };
  discovery: Record<string, DiscoveryEntry>;
  dataroom: Record<string, DataRoomEntry>;
};

export type Catalogs = {
  departments: Department[];
  questions: DiscoveryQuestion[];
  dataroom: DataRoomItem[];
  /** Estado inicial de uma sessão nova (o que já foi visto em reunião). */
  initialDiscovery?: Record<string, { status: DiscoveryStatus; notes?: string }>;
  initialDataroom?: Record<string, { status: DataRoomStatus; notes?: string }>;
};

const MAX_TEXT = 4000;
const MAX_SHORT = 160;

export function emptyDiscoveryEntry(): DiscoveryEntry {
  return { status: "pendente", answer: "", notes: "", owner: "", priority: "", nextStep: "", updatedAt: "" };
}

export function emptyDataRoomEntry(): DataRoomEntry {
  return { status: "a_solicitar", owner: "", due: "", notes: "", updatedAt: "" };
}

export function createSession(catalogs: Catalogs, nowIso: string): MeetingSession {
  const discovery: Record<string, DiscoveryEntry> = {};
  for (const q of catalogs.questions) {
    const init = catalogs.initialDiscovery?.[q.id];
    discovery[q.id] = { ...emptyDiscoveryEntry(), ...(init ? { status: init.status, notes: init.notes ?? "" } : {}) };
  }
  const dataroom: Record<string, DataRoomEntry> = {};
  for (const d of catalogs.dataroom) {
    const init = catalogs.initialDataroom?.[d.id];
    dataroom[d.id] = { ...emptyDataRoomEntry(), ...(init ? { status: init.status, notes: init.notes ?? "" } : {}) };
  }
  return {
    schema: SESSION_SCHEMA,
    version: SESSION_VERSION,
    createdAt: nowIso,
    updatedAt: nowIso,
    meeting: { title: "Discovery SLOG CLEAN × AERA", date: "2026-12-08", notes: "" },
    discovery,
    dataroom,
  };
}

/* ---------- sanitização ---------- */

function str(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  // remove caracteres de controle (exceto quebra de linha e tab) e limita tamanho
  return v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").slice(0, max);
}

function oneOf<T extends string>(v: unknown, allowed: readonly T[], fallback: T): T {
  return typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;
}

function isoDate(v: unknown): string {
  return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
}

function isoDateTime(v: unknown): string {
  return typeof v === "string" && !Number.isNaN(Date.parse(v)) ? v.slice(0, 40) : "";
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export type ImportReport = {
  ok: boolean;
  error?: string;
  session?: MeetingSession;
  imported: number;
  ignored: string[];
};

/**
 * Valida e normaliza um JSON vindo de fora (arquivo importado ou localStorage).
 * Nunca executa conteúdo: só copia campos conhecidos, com tipos e limites.
 */
export function parseSession(raw: unknown, catalogs: Catalogs, nowIso: string): ImportReport {
  if (!isRecord(raw)) return { ok: false, error: "Arquivo não contém um objeto JSON.", imported: 0, ignored: [] };
  if (raw.schema !== SESSION_SCHEMA)
    return { ok: false, error: "Arquivo não é uma sessão SLOG ONE (schema diferente).", imported: 0, ignored: [] };
  const version = typeof raw.version === "number" ? raw.version : NaN;
  if (!Number.isInteger(version) || version < 1 || version > SESSION_VERSION)
    return { ok: false, error: `Versão de sessão não suportada (${String(raw.version)}).`, imported: 0, ignored: [] };

  const base = createSession(catalogs, nowIso);
  const ignored: string[] = [];
  let imported = 0;

  if (isRecord(raw.meeting)) {
    base.meeting = {
      title: str(raw.meeting.title, MAX_SHORT) || base.meeting.title,
      date: isoDate(raw.meeting.date) || base.meeting.date,
      notes: str(raw.meeting.notes, MAX_TEXT),
    };
  }

  if (isRecord(raw.discovery)) {
    for (const [id, value] of Object.entries(raw.discovery)) {
      if (!(id in base.discovery) || !isRecord(value)) {
        ignored.push(id);
        continue;
      }
      base.discovery[id] = {
        status: oneOf(value.status, DISCOVERY_STATUS_IDS, "pendente"),
        answer: str(value.answer, MAX_TEXT),
        notes: str(value.notes, MAX_TEXT),
        owner: str(value.owner, MAX_SHORT),
        priority: oneOf(value.priority, PRIORITY_IDS, ""),
        nextStep: str(value.nextStep, MAX_TEXT),
        updatedAt: isoDateTime(value.updatedAt),
      };
      imported++;
    }
  }

  if (isRecord(raw.dataroom)) {
    for (const [id, value] of Object.entries(raw.dataroom)) {
      if (!(id in base.dataroom) || !isRecord(value)) {
        ignored.push(id);
        continue;
      }
      base.dataroom[id] = {
        status: oneOf(value.status, DATAROOM_STATUS_IDS, "a_solicitar"),
        owner: str(value.owner, MAX_SHORT),
        due: isoDate(value.due),
        notes: str(value.notes, MAX_TEXT),
        updatedAt: isoDateTime(value.updatedAt),
      };
      imported++;
    }
  }

  base.createdAt = isoDateTime(raw.createdAt) || nowIso;
  base.updatedAt = isoDateTime(raw.updatedAt) || nowIso;
  return { ok: true, session: base, imported, ignored };
}

/* ---------- progresso ---------- */

export type Progress = { total: number; done: number; pct: number; byStatus: Record<string, number> };

/** Discovery: concluído = validado ou não aplicável. */
export function discoveryProgress(session: MeetingSession, ids?: string[]): Progress {
  const keys = ids ?? Object.keys(session.discovery);
  const byStatus: Record<string, number> = {};
  let done = 0;
  for (const id of keys) {
    const s = session.discovery[id]?.status ?? "pendente";
    byStatus[s] = (byStatus[s] ?? 0) + 1;
    if (s === "validado" || s === "nao_aplicavel") done++;
  }
  return { total: keys.length, done, pct: keys.length ? done / keys.length : 0, byStatus };
}

/** Data Room: concluído = recebido, em análise ou não aplicável. */
export function dataroomProgress(session: MeetingSession): Progress {
  const keys = Object.keys(session.dataroom);
  const byStatus: Record<string, number> = {};
  let done = 0;
  for (const id of keys) {
    const s = session.dataroom[id].status;
    byStatus[s] = (byStatus[s] ?? 0) + 1;
    if (s === "recebido" || s === "em_analise" || s === "nao_aplicavel") done++;
  }
  return { total: keys.length, done, pct: keys.length ? done / keys.length : 0, byStatus };
}

/* ---------- exportação ---------- */

const DISCOVERY_LABEL: Record<DiscoveryStatus, string> = {
  pendente: "A validar",
  em_discussao: "Informado pela equipe",
  validado: "Confirmado",
  nao_aplicavel: "Não aplicável",
};
const DATAROOM_LABEL: Record<DataRoomStatus, string> = {
  a_solicitar: "Material pendente",
  solicitado: "Solicitado",
  recebido: "Recebido",
  em_analise: "Em análise",
  nao_aplicavel: "Não aplicável",
};
const PRIORITY_LABEL: Record<Priority, string> = { "": "", alta: "Alta", media: "Média", baixa: "Baixa" };

export function statusLabel(kind: "discovery" | "dataroom", id: string): string {
  return kind === "discovery"
    ? DISCOVERY_LABEL[id as DiscoveryStatus] ?? id
    : DATAROOM_LABEL[id as DataRoomStatus] ?? id;
}

export function priorityLabel(id: string): string {
  return PRIORITY_LABEL[id as Priority] ?? "";
}

function mdInline(s: string): string {
  return s.replace(/\r?\n/g, " ").replace(/\|/g, "\\|").trim();
}

function mdBlock(s: string): string {
  return s.trim().replace(/\r?\n/g, "\n  ");
}

export function toMarkdown(session: MeetingSession, catalogs: Catalogs, exportedAtIso: string): string {
  const d = discoveryProgress(session);
  const r = dataroomProgress(session);
  const out: string[] = [];
  out.push(`# ${session.meeting.title}`);
  out.push("");
  out.push(`- Data da reunião: ${session.meeting.date}`);
  out.push(`- Exportado em: ${exportedAtIso}`);
  out.push(`- Discovery: ${d.done}/${d.total} concluídos (${Math.round(d.pct * 100)}%)`);
  out.push(`- Materiais: ${r.done}/${r.total} recebidos ou resolvidos (${Math.round(r.pct * 100)}%)`);
  out.push("- Registro local da apresentação SLOG ONE. Os dados de demonstração não fazem parte desta exportação.");
  if (session.meeting.notes.trim()) {
    out.push("");
    out.push("## Notas gerais");
    out.push("");
    out.push(session.meeting.notes.trim());
  }
  out.push("");
  out.push("## Discovery");
  for (const dept of catalogs.departments) {
    const qs = catalogs.questions.filter((q) => q.dept === dept.id);
    const p = discoveryProgress(session, qs.map((q) => q.id));
    out.push("");
    out.push(`### ${dept.code} ${dept.name} (${p.done}/${p.total})`);
    out.push(`Interlocutores citados: ${dept.interlocutors} (a confirmar)`);
    for (const q of qs) {
      const e = session.discovery[q.id];
      out.push("");
      out.push(`- [${e.status === "validado" ? "x" : " "}] **${q.id}** ${q.text}`);
      out.push(`  - Status: ${DISCOVERY_LABEL[e.status]}`);
      if (e.priority) out.push(`  - Prioridade: ${PRIORITY_LABEL[e.priority]}`);
      if (e.owner) out.push(`  - Responsável: ${mdInline(e.owner)}`);
      if (e.answer.trim()) out.push(`  - Resposta: ${mdBlock(e.answer)}`);
      if (e.notes.trim()) out.push(`  - Observações: ${mdBlock(e.notes)}`);
      if (e.nextStep.trim()) out.push(`  - Próximo passo: ${mdBlock(e.nextStep)}`);
      if (e.updatedAt) out.push(`  - Atualizado em: ${e.updatedAt}`);
    }
  }
  out.push("");
  out.push("## Materiais a pedir");
  out.push("");
  out.push("| ID | Material | Status | Responsável | Prazo | Notas |");
  out.push("|---|---|---|---|---|---|");
  for (const item of catalogs.dataroom) {
    const e = session.dataroom[item.id];
    out.push(
      `| ${item.id} | ${mdInline(item.text)} | ${DATAROOM_LABEL[e.status]} | ${mdInline(e.owner)} | ${e.due} | ${mdInline(e.notes)} |`,
    );
  }
  out.push("");
  return out.join("\n");
}

/** Escapa um campo CSV (RFC 4180) e neutraliza fórmulas em planilhas. */
export function csvField(value: string): string {
  let v = value ?? "";
  if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`;
  return `"${v.replace(/"/g, '""')}"`;
}

export function toCsv(session: MeetingSession, catalogs: Catalogs): string {
  const header = [
    "tipo",
    "id",
    "departamento",
    "item",
    "status",
    "responsavel",
    "prioridade",
    "prazo",
    "resposta",
    "observacoes",
    "proximo_passo",
    "atualizado_em",
  ];
  const rows: string[][] = [];
  const deptName = new Map(catalogs.departments.map((d) => [d.id, d.name]));
  for (const q of catalogs.questions) {
    const e = session.discovery[q.id];
    rows.push([
      "discovery",
      q.id,
      deptName.get(q.dept) ?? q.dept,
      q.text,
      DISCOVERY_LABEL[e.status],
      e.owner,
      PRIORITY_LABEL[e.priority],
      "",
      e.answer,
      e.notes,
      e.nextStep,
      e.updatedAt,
    ]);
  }
  for (const item of catalogs.dataroom) {
    const e = session.dataroom[item.id];
    rows.push(["data_room", item.id, "", item.text, DATAROOM_LABEL[e.status], e.owner, "", e.due, "", e.notes, "", e.updatedAt]);
  }
  // BOM para o Excel reconhecer UTF-8; CRLF conforme RFC 4180.
  return "﻿" + [header, ...rows].map((r) => r.map(csvField).join(",")).join("\r\n") + "\r\n";
}

export function toJson(session: MeetingSession): string {
  return JSON.stringify(session, null, 2);
}

/* ---------- pendências ---------- */

export function openItems(session: MeetingSession, catalogs: Catalogs, todayIso: string) {
  const highPending = catalogs.questions.filter((q) => {
    const e = session.discovery[q.id];
    return e.priority === "alta" && (e.status === "pendente" || e.status === "em_discussao");
  });
  const inDiscussion = catalogs.questions.filter((q) => session.discovery[q.id].status === "em_discussao");
  const overdue = catalogs.dataroom.filter((i) => {
    const e = session.dataroom[i.id];
    return !!e.due && e.due < todayIso && (e.status === "a_solicitar" || e.status === "solicitado");
  });
  const withNextStep = catalogs.questions.filter((q) => session.discovery[q.id].nextStep.trim().length > 0);
  return { highPending, inDiscussion, overdue, withNextStep };
}
