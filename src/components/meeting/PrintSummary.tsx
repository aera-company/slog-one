"use client";

import { DATAROOM_ITEMS, DEPARTMENTS, DISCOVERY_QUESTIONS } from "@/data/discovery";
import { useMeetingSession } from "@/lib/useMeetingSession";
import { discoveryProgress, dataroomProgress, priorityLabel, statusLabel } from "@/lib/session";
import { dateBR } from "@/lib/format";

/* Versão de reunião para impressão (visível só em html.print-meeting). */
export function PrintSummary() {
  const { session } = useMeetingSession();
  const d = discoveryProgress(session);
  const r = dataroomProgress(session);
  return (
    <div className="print-only" aria-hidden>
      <h1 style={{ fontSize: "18pt", fontWeight: 600 }}>{session.meeting.title}</h1>
      <p>
        Reunião {dateBR(session.meeting.date)} · Discovery {d.done}/{d.total} · Materiais {r.done}/{r.total}
      </p>
      {session.meeting.notes && <p style={{ whiteSpace: "pre-wrap", marginTop: 8 }}>{session.meeting.notes}</p>}
      {DEPARTMENTS.map((dep) => (
        <div key={dep.id} style={{ marginTop: 14, breakInside: "avoid-page" }}>
          <h2 style={{ fontSize: "13pt", fontWeight: 600, borderBottom: "1px solid #000" }}>
            {dep.code} {dep.name}
          </h2>
          {DISCOVERY_QUESTIONS.filter((q) => q.dept === dep.id).map((q) => {
            const e = session.discovery[q.id];
            return (
              <div key={q.id} style={{ marginTop: 6, breakInside: "avoid" }}>
                <strong>
                  {q.id} [{statusLabel("discovery", e.status)}
                  {e.priority ? ` · ${priorityLabel(e.priority)}` : ""}]
                </strong>{" "}
                {q.text}
                {e.owner && <div>Responsável: {e.owner}</div>}
                {e.answer && <div style={{ whiteSpace: "pre-wrap" }}>Resposta: {e.answer}</div>}
                {e.notes && <div style={{ whiteSpace: "pre-wrap" }}>Observações: {e.notes}</div>}
                {e.nextStep && <div style={{ whiteSpace: "pre-wrap" }}>Próximo passo: {e.nextStep}</div>}
              </div>
            );
          })}
        </div>
      ))}
      <h2 style={{ fontSize: "13pt", fontWeight: 600, borderBottom: "1px solid #000", marginTop: 16 }}>Materiais a pedir</h2>
      {DATAROOM_ITEMS.map((i) => {
        const e = session.dataroom[i.id];
        return (
          <div key={i.id} style={{ marginTop: 4, breakInside: "avoid" }}>
            <strong>
              {i.id} [{statusLabel("dataroom", e.status)}]
            </strong>{" "}
            {i.text}
            {(e.owner || e.due) && (
              <div>
                {e.owner && `Responsável: ${e.owner}`} {e.due && ` · Prazo: ${dateBR(e.due)}`}
              </div>
            )}
            {e.notes && <div style={{ whiteSpace: "pre-wrap" }}>Notas: {e.notes}</div>}
          </div>
        );
      })}
    </div>
  );
}
