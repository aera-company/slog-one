"use client";

import { useMemo, useState } from "react";
import { Btn, FieldLabel, Segmented, Tag } from "@/components/ui/primitives";
import { DEMO_TODAY, PROFESSIONALS, QUALIFICATIONS, ROLES } from "@/data/demo";
import { EMERGENCY_DEMAND } from "@/data/scenario";
import { addDays, expiringQualifications, formatShortDate, matchTeam, suggestSelection, type Demand } from "@/lib/teamMatch";
import { PRO_STATUS } from "@/lib/labels";
import { dateBR } from "@/lib/format";
import type { ProfessionalStatus, QualificationCode, Role } from "@/lib/types";

type Tab = "match" | "equipe" | "treinamentos";

/* 06 · PEOPLE INTELLIGENCE · escala, filtros, Team Match e alertas */
export function People() {
  const [tab, setTab] = useState<Tab>("match");
  return (
    <>
      <Segmented<Tab>
        label="Visão"
        value={tab}
        onChange={setTab}
        options={[
          { id: "match", label: "Montagem de equipe" },
          { id: "equipe", label: "Equipe e escala" },
          { id: "treinamentos", label: "Treinamentos" },
        ]}
      />
      <div className="mt-8">
        {tab === "match" && <TeamMatch />}
        {tab === "equipe" && <Roster />}
        {tab === "treinamentos" && <Trainings />}
      </div>
    </>
  );
}

/* ---------------- Montagem de equipe ---------------- */
function TeamMatch() {
  const [demand, setDemand] = useState<Demand>(EMERGENCY_DEMAND);
  const matches = useMemo(() => matchTeam(PROFESSIONALS, demand), [demand]);
  const [picked, setPicked] = useState<string[]>(() => suggestSelection(matchTeam(PROFESSIONALS, EMERGENCY_DEMAND)));
  const [requested, setRequested] = useState(false);

  const needed = demand.requirements.reduce((a, r) => a + r.count, 0);
  const eligibleIds = new Set(matches.flatMap((m) => m.ranked.map((c) => c.pro.id)));
  const validPicked = picked.filter((id) => eligibleIds.has(id));

  const setCount = (role: Role, delta: number) => {
    setRequested(false);
    setDemand((d) => ({
      ...d,
      requirements: d.requirements.map((r) => (r.role === role ? { ...r, count: Math.max(0, Math.min(6, r.count + delta)) } : r)),
    }));
  };

  const toggle = (id: string) => {
    setRequested(false);
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-5 lg:col-span-4" onSubmit={(e) => e.preventDefault()}>
        <span className="label-mono text-accent-text">Demanda</span>
        <p className="text-sm leading-relaxed text-muted">
          Embarque emergencial, espaço confinado offshore. Ajuste datas e quantidades para ver a elegibilidade mudar.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <FieldLabel htmlFor="tm-start">Embarque</FieldLabel>
            <input
              id="tm-start"
              type="date"
              className="field"
              value={demand.start}
              onChange={(e) => e.target.value && setDemand((d) => ({ ...d, start: e.target.value }))}
            />
          </div>
          <div>
            <FieldLabel htmlFor="tm-days">Dias</FieldLabel>
            <input
              id="tm-days"
              type="number"
              min={1}
              max={60}
              className="field"
              value={demand.days}
              onChange={(e) => setDemand((d) => ({ ...d, days: Math.max(1, Math.min(60, Number(e.target.value) || 1)) }))}
            />
          </div>
        </div>
        <div>
          <FieldLabel htmlFor="tm-rest">Descanso mínimo (dias, regra a validar)</FieldLabel>
          <input
            id="tm-rest"
            type="number"
            min={0}
            max={14}
            className="field"
            value={demand.minRestDays}
            onChange={(e) => setDemand((d) => ({ ...d, minRestDays: Math.max(0, Math.min(14, Number(e.target.value) || 0)) }))}
          />
        </div>
        <fieldset className="flex flex-col gap-2">
          <legend className="label-mono mb-2 text-muted">Composição e requisitos</legend>
          {demand.requirements.map((r) => (
            <div key={r.role} className="flex items-center justify-between gap-3 border-t border-line pt-2">
              <div>
                <div className="text-sm font-medium">{ROLES[r.role]}</div>
                <div className="label-mono text-[10px] text-muted">{r.quals.join(" · ")}</div>
              </div>
              <div className="flex items-center gap-1">
                <button type="button" aria-label={`Menos ${ROLES[r.role]}`} onClick={() => setCount(r.role, -1)} className="h-11 w-11 rounded-md border border-line-strong">
                  −
                </button>
                <span className="w-6 text-center tabular-nums" aria-live="polite">
                  {r.count}
                </span>
                <button type="button" aria-label={`Mais ${ROLES[r.role]}`} onClick={() => setCount(r.role, 1)} className="h-11 w-11 rounded-md border border-line-strong">
                  +
                </button>
              </div>
            </div>
          ))}
        </fieldset>
        <Btn variant="ghost" onClick={() => { setDemand(EMERGENCY_DEMAND); setPicked(suggestSelection(matchTeam(PROFESSIONALS, EMERGENCY_DEMAND))); setRequested(false); }}>
          Restaurar cenário
        </Btn>
      </form>

      <div className="flex flex-col gap-6 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface p-4">
          <div>
            <div className="text-lg font-semibold tabular-nums">
              {validPicked.length} de {needed} selecionados
            </div>
            <div className="text-sm text-muted">
              Período {formatShortDate(demand.start)} a {formatShortDate(addDays(demand.start, demand.days - 1))} · elegível não significa confirmado
            </div>
          </div>
          <Btn variant="primary" disabled={validPicked.length === 0} onClick={() => setRequested(true)}>
            Solicitar confirmação
          </Btn>
        </div>
        {requested && (
          <p role="status" className="rounded-lg border border-accent/40 bg-surface p-4 text-sm">
            Simulação: {validPicked.length} pedidos de confirmação ficariam pendentes de resposta. Nenhuma mensagem foi enviada. A
            integração oficial de WhatsApp, com consentimento, é tema do discovery.
          </p>
        )}

        {matches.map((m) => (
          <section key={m.requirement.role} aria-label={ROLES[m.requirement.role]} className="rounded-lg border border-line bg-surface">
            <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
              <h3 className="font-semibold">
                {ROLES[m.requirement.role]} <span className="font-normal text-muted">· precisa de {m.requirement.count}</span>
              </h3>
              {m.shortfall > 0 ? (
                <Tag tone="alert">Faltam {m.shortfall}</Tag>
              ) : (
                <Tag tone="ok">{m.ranked.length} elegível(is)</Tag>
              )}
            </header>
            <ul>
              {m.ranked.map((c) => {
                const on = picked.includes(c.pro.id);
                return (
                  <li key={c.pro.id} className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3 last:border-b-0">
                    <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3">
                      <input type="checkbox" checked={on} onChange={() => toggle(c.pro.id)} className="h-5 w-5 accent-[var(--slog-blue)]" />
                      <span>
                        <span className="font-medium">{c.pro.name}</span>
                        <span className="block text-xs text-muted">
                          Pontuação {c.score.toFixed(1)}
                          {c.pro.lastDemobilized && ` · desmobilizado em ${formatShortDate(c.pro.lastDemobilized)}`}
                        </span>
                      </span>
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {c.notes.map((n) => (
                        <Tag key={n} tone={n.includes("vence") ? "warn" : "accent"}>
                          {n}
                        </Tag>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
            {m.excluded.length > 0 && (
              <details className="border-t border-line px-4 py-3">
                <summary className="min-h-9 cursor-pointer text-sm text-muted">
                  {m.excluded.length} disponível(is) fora dos requisitos
                </summary>
                <ul className="mt-2 flex flex-col gap-1.5 text-sm">
                  {m.excluded.map((c) => (
                    <li key={c.pro.id} className="flex flex-wrap justify-between gap-2">
                      <span>{c.pro.name}</span>
                      <span className="text-alert">{c.reasons.join(" · ")}</span>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Equipe e escala ---------------- */
function Roster() {
  const [status, setStatus] = useState<ProfessionalStatus | "todos">("todos");
  const [role, setRole] = useState<Role | "todas">("todas");
  const [qual, setQual] = useState<QualificationCode | "todas">("todas");

  const list = PROFESSIONALS.filter(
    (p) =>
      (status === "todos" || p.status === status) &&
      (role === "todas" || p.role === role) &&
      (qual === "todas" || p.qualifications.some((q) => q.code === qual && q.expires >= DEMO_TODAY)),
  );

  const counts = (s: ProfessionalStatus) => PROFESSIONALS.filter((p) => p.status === s).length;

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-3 md:grid-cols-3">
        <div>
          <FieldLabel htmlFor="r-status">Situação</FieldLabel>
          <select id="r-status" className="field" value={status} onChange={(e) => setStatus(e.target.value as ProfessionalStatus | "todos")}>
            <option value="todos">Todas ({PROFESSIONALS.length})</option>
            {(Object.keys(PRO_STATUS) as ProfessionalStatus[]).map((s) => (
              <option key={s} value={s}>
                {PRO_STATUS[s].label} ({counts(s)})
              </option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="r-role">Função</FieldLabel>
          <select id="r-role" className="field" value={role} onChange={(e) => setRole(e.target.value as Role | "todas")}>
            <option value="todas">Todas</option>
            {(Object.keys(ROLES) as Role[]).map((r) => (
              <option key={r} value={r}>
                {ROLES[r]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="r-qual">Qualificação válida</FieldLabel>
          <select id="r-qual" className="field" value={qual} onChange={(e) => setQual(e.target.value as QualificationCode | "todas")}>
            <option value="todas">Qualquer</option>
            {(Object.keys(QUALIFICATIONS) as QualificationCode[]).map((q) => (
              <option key={q} value={q}>
                {QUALIFICATIONS[q]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p className="text-sm text-muted" aria-live="polite">
        {list.length} profissional(is). Nomes fictícios, sem fotos.
      </p>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.id} className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-muted">{ROLES[p.role]}</div>
              </div>
              <Tag tone={PRO_STATUS[p.status].tone}>{PRO_STATUS[p.status].label}</Tag>
            </div>
            <div className="flex flex-wrap gap-1">
              {p.qualifications.map((q) => (
                <span
                  key={q.code}
                  title={`Validade ${dateBR(q.expires)}`}
                  className={`label-mono rounded-sm px-1.5 py-0.5 text-[10px] ${q.expires < DEMO_TODAY ? "bg-alert/15 text-alert" : "bg-surface-2 text-muted"}`}
                >
                  {q.code}
                </span>
              ))}
            </div>
            {p.note && <div className="text-xs text-muted">{p.note}</div>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Treinamentos ---------------- */
function Trainings() {
  const [range, setRange] = useState<"30" | "60" | "90">("60");
  const alerts = expiringQualifications(PROFESSIONALS, DEMO_TODAY, Number(range));
  const expired = alerts.filter((a) => a.daysLeft < 0).length;
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented<"30" | "60" | "90">
          label="Janela de alerta"
          value={range}
          onChange={setRange}
          options={[
            { id: "30", label: "30 dias" },
            { id: "60", label: "60 dias" },
            { id: "90", label: "90 dias" },
          ]}
        />
        <p className="text-sm text-muted">
          {alerts.length} alerta(s), {expired} vencido(s). O aviso de 60 dias citado é sugestão a confirmar.
        </p>
      </div>
      <div className="scroll-x rounded-lg border border-line bg-surface">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">Qualificações vencidas ou a vencer</caption>
          <thead>
            <tr className="label-mono text-muted">
              <th scope="col" className="px-4 py-3 font-normal">Profissional</th>
              <th scope="col" className="px-4 py-3 font-normal">Qualificação</th>
              <th scope="col" className="px-4 py-3 font-normal">Validade</th>
              <th scope="col" className="px-4 py-3 font-normal">Situação</th>
              <th scope="col" className="px-4 py-3 font-normal">Ação sugerida</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((a) => (
              <tr key={`${a.pro.id}-${a.code}`} className="border-t border-line">
                <td className="px-4 py-3">
                  {a.pro.name}
                  <div className="text-xs text-muted">{ROLES[a.pro.role]}</div>
                </td>
                <td className="px-4 py-3">{QUALIFICATIONS[a.code]}</td>
                <td className="px-4 py-3 tabular-nums">{dateBR(a.expires)}</td>
                <td className="px-4 py-3">
                  {a.daysLeft < 0 ? <Tag tone="alert">Vencido</Tag> : <Tag tone="warn">{a.daysLeft} dias</Tag>}
                </td>
                <td className="px-4 py-3 text-muted">{a.daysLeft < 0 ? "Bloquear para embarque" : "Planejar renovação"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted">
        Futuro: aviso automático ao colaborador e ao gestor, com responsável definido. Nesta apresentação nenhum aviso é enviado.
      </p>
    </div>
  );
}
