"use client";

import { useMemo, useState } from "react";
import { FieldLabel, Meter, Tag } from "@/components/ui/primitives";
import { DATAROOM_ITEMS, DATAROOM_STATUS } from "@/data/discovery";
import { CATALOGS, useMeetingSession } from "@/lib/useMeetingSession";
import { dataroomProgress, openItems, type DataRoomStatus } from "@/lib/session";
import { dateBR, dateTimeBR } from "@/lib/format";

const TONE: Record<DataRoomStatus, "neutral" | "warn" | "ok" | "accent"> = {
  a_solicitar: "neutral",
  solicitado: "warn",
  recebido: "ok",
  em_analise: "accent",
  nao_aplicavel: "neutral",
};

/* 14 · DATA ROOM · checklist de materiais, só metadados (sem upload) */
export function DataRoom() {
  const { session, updateDataRoom } = useMeetingSession();
  const [status, setStatus] = useState<DataRoomStatus | "todos">("todos");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const progress = dataroomProgress(session);
  const today = new Date().toISOString().slice(0, 10);
  const pend = openItems(session, CATALOGS, today);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return DATAROOM_ITEMS.filter((i) => {
      const e = session.dataroom[i.id];
      if (status !== "todos" && e.status !== status) return false;
      if (term && !`${i.id} ${i.text} ${e.owner} ${e.notes}`.toLowerCase().includes(term)) return false;
      return true;
    });
  }, [session, status, q]);

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-5 md:col-span-5">
            <div className="flex items-baseline justify-between">
              <span className="label-mono text-muted">Recebidos ou resolvidos</span>
              <span className="text-2xl font-semibold tabular-nums">
                {progress.done}/{progress.total}
              </span>
            </div>
            <Meter value={progress.pct} label="Progresso do data room" />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {DATAROOM_STATUS.map((s) => (
                <Tag key={s.id} tone={TONE[s.id]}>
                  {s.label} {progress.byStatus[s.id] ?? 0}
                </Tag>
              ))}
            </div>
            {pend.overdue.length > 0 && (
              <p className="mt-2 text-sm text-alert">{pend.overdue.length} item(ns) com prazo vencido e ainda não recebido(s).</p>
            )}
          </div>
          <div className="grid gap-3 rounded-lg border border-line bg-surface p-5 sm:grid-cols-2 md:col-span-7">
            <div>
              <FieldLabel htmlFor="dr-status">Status</FieldLabel>
              <select id="dr-status" className="field" value={status} onChange={(e) => setStatus(e.target.value as DataRoomStatus | "todos")}>
                <option value="todos">Todos</option>
                {DATAROOM_STATUS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <FieldLabel htmlFor="dr-q">Busca</FieldLabel>
              <input id="dr-q" type="search" className="field" placeholder="Material, responsável…" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <p className="text-xs leading-relaxed text-muted sm:col-span-2">
              Sem upload, sem credenciais. Pedir dados anonimizados ou minimizados sempre que possível.
            </p>
          </div>
        </div>

        <p className="text-sm text-muted" aria-live="polite">
          {list.length} de {DATAROOM_ITEMS.length} materiais
        </p>
        <ul className="flex flex-col gap-2">
          {list.map((item) => {
            const e = session.dataroom[item.id];
            const isOpen = open === item.id;
            const overdue = !!e.due && e.due < today && (e.status === "a_solicitar" || e.status === "solicitado");
            return (
              <li key={item.id} className="rounded-lg border border-line bg-surface">
                <div className="grid gap-3 p-4 md:grid-cols-[1fr_220px_auto] md:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="label-mono text-muted">{item.id}</span>
                      {e.owner && <Tag>{e.owner}</Tag>}
                      {e.due && <Tag tone={overdue ? "alert" : "neutral"}>Prazo {dateBR(e.due)}</Tag>}
                    </div>
                    <p className="mt-1.5 leading-snug">{item.text}</p>
                  </div>
                  <div>
                    <label className="sr-only" htmlFor={`${item.id}-status`}>
                      Status de {item.id}
                    </label>
                    <select
                      id={`${item.id}-status`}
                      className="field"
                      value={e.status}
                      onChange={(ev) => updateDataRoom(item.id, { status: ev.target.value as DataRoomStatus })}
                    >
                      {DATAROOM_STATUS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`dr-edit-${item.id}`}
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    className="min-h-11 justify-self-start text-sm font-medium text-slog-blue underline-offset-4 hover:underline md:justify-self-end"
                  >
                    {isOpen ? "Fechar" : "Detalhes"}
                  </button>
                </div>
                {isOpen && (
                  <div id={`dr-edit-${item.id}`} className="grid gap-3 border-t border-line p-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor={`${item.id}-owner`}>Responsável</FieldLabel>
                      <input id={`${item.id}-owner`} className="field" maxLength={160} value={e.owner} onChange={(ev) => updateDataRoom(item.id, { owner: ev.target.value })} />
                    </div>
                    <div>
                      <FieldLabel htmlFor={`${item.id}-due`}>Prazo</FieldLabel>
                      <input id={`${item.id}-due`} type="date" className="field" value={e.due} onChange={(ev) => updateDataRoom(item.id, { due: ev.target.value })} />
                    </div>
                    <div className="sm:col-span-2">
                      <FieldLabel htmlFor={`${item.id}-notes`}>Notas</FieldLabel>
                      <textarea id={`${item.id}-notes`} rows={2} className="field" value={e.notes} onChange={(ev) => updateDataRoom(item.id, { notes: ev.target.value })} />
                    </div>
                    <p className="text-xs text-muted sm:col-span-2">{e.updatedAt ? `Atualizado em ${dateTimeBR(e.updatedAt)}` : "Sem registros ainda."}</p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
