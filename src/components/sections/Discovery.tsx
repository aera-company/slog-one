"use client";

import { useMemo, useState } from "react";
import { FieldLabel, Meter, Tag } from "@/components/ui/primitives";
import { DEPARTMENTS, DISCOVERY_QUESTIONS, DISCOVERY_STATUS, PRIORITIES } from "@/data/discovery";
import { CATALOGS, useMeetingSession } from "@/lib/useMeetingSession";
import { discoveryProgress, openItems, priorityLabel, type DiscoveryStatus, type Priority } from "@/lib/session";
import { dateTimeBR } from "@/lib/format";

type StatusFilter = DiscoveryStatus | "todos" | "abertos";

const STATUS_TONE: Record<DiscoveryStatus, "neutral" | "warn" | "ok" | "accent"> = {
  pendente: "neutral",
  em_discussao: "warn",
  validado: "ok",
  nao_aplicavel: "neutral",
};

/* 13 · DISCOVERY · checklist editável, persistido localmente */
export function Discovery({ fixedDept }: { fixedDept?: string } = {}) {
  const { session, updateDiscovery, updateMeeting } = useMeetingSession();
  const [dept, setDept] = useState<string>(fixedDept ?? "todos");
  const [status, setStatus] = useState<StatusFilter>("todos");
  const [priority, setPriority] = useState<Priority | "todas">("todas");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const overall = discoveryProgress(session);
  const pend = openItems(session, CATALOGS, new Date().toISOString().slice(0, 10));

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return DISCOVERY_QUESTIONS.filter((item) => {
      const e = session.discovery[item.id];
      if (dept !== "todos" && item.dept !== dept) return false;
      if (status === "abertos" && !(e.status === "pendente" || e.status === "em_discussao")) return false;
      if (status !== "todos" && status !== "abertos" && e.status !== status) return false;
      if (priority !== "todas" && e.priority !== priority) return false;
      if (term) {
        const hay = `${item.id} ${item.text} ${e.answer} ${e.notes} ${e.owner} ${e.nextStep}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [session, dept, status, priority, q]);

  return (
    <>
      <div className="flex flex-col gap-6">
        {/* progresso */}
        <div className={fixedDept ? "hidden" : "grid gap-6 lg:grid-cols-12"}>
          <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5 lg:col-span-5">
            <div className="flex items-baseline justify-between">
              <span className="label-mono text-muted">Progresso geral</span>
              <span className="text-2xl font-semibold tabular-nums">
                {overall.done}/{overall.total}
              </span>
            </div>
            <Meter value={overall.pct} label="Progresso do discovery" />
            <p className="text-xs text-muted">Concluído = validado ou não aplicável.</p>
            <ul className="mt-2 flex flex-col gap-2">
              {DEPARTMENTS.map((d) => {
                const ids = DISCOVERY_QUESTIONS.filter((x) => x.dept === d.id).map((x) => x.id);
                const p = discoveryProgress(session, ids);
                return (
                  <li key={d.id}>
                    <button
                      type="button"
                      onClick={() => setDept(dept === d.id ? "todos" : d.id)}
                      aria-pressed={dept === d.id}
                      className={`grid min-h-11 w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 rounded-md px-2 py-1.5 text-left text-sm hover:bg-surface-2 ${
                        dept === d.id ? "bg-surface-2" : ""
                      }`}
                    >
                      <span>
                        <span className="label-mono mr-2 text-muted">{d.code}</span>
                        {d.name}
                      </span>
                      <span className="tabular-nums text-muted">
                        {p.done}/{p.total}
                      </span>
                      <Meter value={p.pct} label={`Progresso ${d.name}`} className="col-span-2 h-1" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5 lg:col-span-7">
            <span className="label-mono text-muted">Resumo de pendências</span>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Summary n={overall.byStatus.pendente ?? 0} label="A validar" />
              <Summary n={pend.inDiscussion.length} label="Informados pela equipe" />
              <Summary n={pend.highPending.length} label="Alta prioridade abertas" tone={pend.highPending.length ? "alert" : undefined} />
              <Summary n={pend.withNextStep.length} label="Com próximo passo" />
            </div>
            {pend.highPending.length > 0 && (
              <ul className="mt-1 flex flex-col gap-1 text-sm">
                {pend.highPending.slice(0, 5).map((x) => (
                  <li key={x.id}>
                    <button type="button" className="text-left underline-offset-4 hover:underline" onClick={() => { setDept("todos"); setStatus("todos"); setPriority("todas"); setQ(x.id); setOpen(x.id); }}>
                      <span className="label-mono mr-2 text-alert">{x.id}</span>
                      {x.text}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-2">
              <FieldLabel htmlFor="meeting-notes">Notas gerais da reunião</FieldLabel>
              <textarea
                id="meeting-notes"
                rows={3}
                className="field"
                placeholder="Decisões, combinados, próxima data de validação…"
                value={session.meeting.notes}
                onChange={(e) => updateMeeting({ notes: e.target.value })}
              />
              <p className="mt-1 text-xs text-muted">Não registrar dados pessoais sensíveis, senhas ou documentos.</p>
            </div>
          </div>
        </div>

        {/* filtros */}
        <div className="grid gap-3 rounded-lg border border-line bg-surface p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className={fixedDept ? "hidden" : ""}>
            <FieldLabel htmlFor="f-dept">Área</FieldLabel>
            <select id="f-dept" className="field" value={dept} onChange={(e) => setDept(e.target.value)}>
              <option value="todos">Todas as áreas</option>
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.code} {d.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel htmlFor="f-status">Status</FieldLabel>
            <select id="f-status" className="field" value={status} onChange={(e) => setStatus(e.target.value as StatusFilter)}>
              <option value="todos">Todos</option>
              <option value="abertos">Abertos (pendente + em discussão)</option>
              {DISCOVERY_STATUS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel htmlFor="f-prio">Prioridade</FieldLabel>
            <select id="f-prio" className="field" value={priority} onChange={(e) => setPriority(e.target.value as Priority | "todas")}>
              <option value="todas">Todas</option>
              {PRIORITIES.map((p) => (
                <option key={p.id || "none"} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel htmlFor="f-q">Busca</FieldLabel>
            <input id="f-q" type="search" className="field" placeholder="Pergunta, resposta, responsável…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <p className="text-sm text-muted" aria-live="polite">
          {filtered.length} de {DISCOVERY_QUESTIONS.length} perguntas
        </p>

        {/* lista */}
        <div className="flex flex-col gap-8">
          {DEPARTMENTS.filter((d) => filtered.some((x) => x.dept === d.id)).map((d) => (
            <section key={d.id} aria-labelledby={`dept-${d.id}`}>
              <header className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2">
                <h3 id={`dept-${d.id}`} className="text-lg font-semibold">
                  <span className="label-mono mr-2 text-muted">{d.code}</span>
                  {d.name}
                </h3>
                <span className="text-sm text-muted">Interlocutores citados: {d.interlocutors} (a confirmar)</span>
              </header>
              <ul className="flex flex-col gap-2">
                {filtered
                  .filter((x) => x.dept === d.id)
                  .map((item) => {
                    const e = session.discovery[item.id];
                    const isOpen = open === item.id;
                    const filled = !!(e.answer || e.notes || e.owner || e.nextStep);
                    return (
                      <li key={item.id} className="rounded-lg border border-line bg-surface">
                        <div className="flex flex-col gap-3 p-4 md:flex-row md:items-start md:justify-between">
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="label-mono text-muted">{item.id}</span>
                              {e.priority && <Tag tone={e.priority === "alta" ? "alert" : "neutral"}>Prioridade {priorityLabel(e.priority)}</Tag>}
                              {e.owner && <Tag>{e.owner}</Tag>}
                            </div>
                            <p className="mt-1.5 leading-snug">{item.text}</p>
                          </div>
                          <div className="flex flex-col items-start gap-2 md:items-end">
                            <div role="radiogroup" aria-label={`Status de ${item.id}`} className="flex flex-wrap gap-1">
                              {DISCOVERY_STATUS.map((s) => (
                                <button
                                  key={s.id}
                                  type="button"
                                  role="radio"
                                  aria-checked={e.status === s.id}
                                  onClick={() => updateDiscovery(item.id, { status: s.id })}
                                  className={`min-h-9 rounded-md border px-2.5 text-xs ${
                                    e.status === s.id ? "border-carbon bg-carbon text-white" : "border-line-strong text-muted hover:text-foreground"
                                  }`}
                                >
                                  {s.label}
                                </button>
                              ))}
                            </div>
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              aria-controls={`edit-${item.id}`}
                              onClick={() => setOpen(isOpen ? null : item.id)}
                              className="min-h-9 text-sm font-medium text-slog-blue underline-offset-4 hover:underline"
                            >
                              {isOpen ? "Fechar registro" : filled ? "Ver registro" : "Registrar resposta"}
                            </button>
                          </div>
                        </div>
                        {isOpen && (
                          <div id={`edit-${item.id}`} className="grid gap-3 border-t border-line p-4 md:grid-cols-2">
                            <div className="md:col-span-2">
                              <FieldLabel htmlFor={`${item.id}-answer`}>Resposta</FieldLabel>
                              <textarea id={`${item.id}-answer`} rows={3} className="field" value={e.answer} onChange={(ev) => updateDiscovery(item.id, { answer: ev.target.value })} />
                            </div>
                            <div>
                              <FieldLabel htmlFor={`${item.id}-notes`}>Observações</FieldLabel>
                              <textarea id={`${item.id}-notes`} rows={2} className="field" value={e.notes} onChange={(ev) => updateDiscovery(item.id, { notes: ev.target.value })} />
                            </div>
                            <div>
                              <FieldLabel htmlFor={`${item.id}-next`}>Próximo passo</FieldLabel>
                              <textarea id={`${item.id}-next`} rows={2} className="field" value={e.nextStep} onChange={(ev) => updateDiscovery(item.id, { nextStep: ev.target.value })} />
                            </div>
                            <div>
                              <FieldLabel htmlFor={`${item.id}-owner`}>Responsável</FieldLabel>
                              <input id={`${item.id}-owner`} className="field" maxLength={160} placeholder={`Sugestão: ${d.interlocutors}`} value={e.owner} onChange={(ev) => updateDiscovery(item.id, { owner: ev.target.value })} />
                            </div>
                            <div>
                              <FieldLabel htmlFor={`${item.id}-prio`}>Prioridade</FieldLabel>
                              <select id={`${item.id}-prio`} className="field" value={e.priority} onChange={(ev) => updateDiscovery(item.id, { priority: ev.target.value as Priority })}>
                                {PRIORITIES.map((p) => (
                                  <option key={p.id || "none"} value={p.id}>
                                    {p.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <p className="text-xs text-muted md:col-span-2">
                              {e.updatedAt ? `Atualizado em ${dateTimeBR(e.updatedAt)}` : "Sem registros ainda."} · Status atual:{" "}
                              <Tag tone={STATUS_TONE[e.status]}>{DISCOVERY_STATUS.find((s) => s.id === e.status)?.label}</Tag>
                            </p>
                          </div>
                        )}
                      </li>
                    );
                  })}
              </ul>
            </section>
          ))}
          {filtered.length === 0 && <p className="rounded-lg border border-line p-8 text-center text-muted">Nenhuma pergunta com esses filtros.</p>}
        </div>
      </div>
    </>
  );
}

function Summary({ n, label, tone }: { n: number; label: string; tone?: "alert" }) {
  return (
    <div className="border-t border-line pt-2">
      <div className={`text-2xl font-semibold tabular-nums ${tone === "alert" ? "text-alert" : ""}`}>{n}</div>
      <div className="text-xs text-muted">{label}</div>
    </div>
  );
}
