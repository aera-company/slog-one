"use client";

import { useMemo, useState } from "react";
import { Tag } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { ASSETS, CONSUMABLES, DEMO_TODAY, MONTHLY, OPERATIONS, PROFESSIONALS } from "@/data/demo";
import { RECON_ITEMS } from "@/data/revenue";
import { addDays, daysBetween, expiringQualifications } from "@/lib/teamMatch";
import { reconRows, reconSummary } from "@/lib/reconciliation";
import { MODALITY, OP_STATUS } from "@/lib/labels";
import { brl, dateBR } from "@/lib/format";
import { openDemoTab, type DemoTab } from "@/lib/scrollTo";
import type { Operation } from "@/lib/types";

/* ============================================================
   CENTRAL DE OPERAÇÕES · o painel de quem toca a operação
   Gráficos em SVG, sem biblioteca. Tudo calculado do dataset fictício.
   ============================================================ */

const BLUE = "#002cbc";
const ORANGE = "#ff6a00";
const GREY = "#aab3bd";

export function Dashboard() {
  const kpi = useMemo(() => {
    const count = (s: string) => PROFESSIONALS.filter((p) => p.status === s).length;
    const alerts = expiringQualifications(PROFESSIONALS, DEMO_TODAY, 60);
    return {
      emCampo: OPERATIONS.filter((o) => o.status === "execucao" || o.status === "mobilizacao").length,
      mobilizados: count("mobilizado"),
      disponiveis: count("disponivel"),
      outros: PROFESSIONALS.length - count("mobilizado") - count("disponivel"),
      treinamentos: alerts.length,
      vencidos: alerts.filter((a) => a.daysLeft < 0).length,
      preventivas: ASSETS.filter((a) => a.nextMaintenance < DEMO_TODAY),
      estoque: CONSUMABLES.filter((c) => c.stock < c.minimum),
      gap: reconSummary(reconRows(RECON_ITEMS), {}).gap,
    };
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl md:text-3xl">Bom dia. Aqui está a operação de hoje.</h3>
          <p className="text-sm text-muted">Referência {dateBR(DEMO_TODAY)} · dados fictícios de demonstração</p>
        </div>
      </div>

      {/* indicadores */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Operações em campo" value={kpi.emCampo} hint={`${OPERATIONS.length} na carteira`} series={MONTHLY.map((m) => m.emCampo)} color={BLUE} />
        <KpiCard label="Profissionais disponíveis" value={kpi.disponiveis} hint={`de ${PROFESSIONALS.length} · ${kpi.mobilizados} em campo`} series={[9, 11, 8, 10, 7, 12]} color={BLUE} action={{ label: "Montar equipe", tab: "pessoas" }} />
        <KpiCard label="Executado ainda não medido" value={brl(kpi.gap)} hint="DEMO-0038 · em revisão" series={MONTHLY.map((m) => m.executado - m.medido)} color={ORANGE} highlight action={{ label: "Conferir", tab: "receita" }} />
        <KpiCard label="Propostas no mês" value={MONTHLY[MONTHLY.length - 1].propostas} hint={`${MONTHLY[MONTHLY.length - 1].aprovadas} aprovadas`} series={MONTHLY.map((m) => m.propostas)} color={BLUE} action={{ label: "Nova proposta", tab: "propostas" }} />
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <RevenueChart className="xl:col-span-8" />
        <TeamDonut className="xl:col-span-4" mobilizados={kpi.mobilizados} disponiveis={kpi.disponiveis} outros={kpi.outros} />
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <OpsCalendar className="xl:col-span-8" />
        <section aria-label="Precisa de atenção" className="flex flex-col rounded-xl border border-line bg-surface p-5 xl:col-span-4">
          <h4 className="font-semibold">Precisa de atenção</h4>
          <ul className="mt-3 flex flex-1 flex-col divide-y divide-line">
            <Attention tone="alert" icon="treinamentos" title={`${kpi.vencidos} treinamentos vencidos`} detail={`${kpi.treinamentos} vencem em até 60 dias`} tab="pessoas" />
            {kpi.preventivas.map((a) => (
              <Attention key={a.tag} tone="alert" icon="ativos" title={`Preventiva atrasada · ${a.tag}`} detail={`${a.name} · ${-daysBetween(DEMO_TODAY, a.nextMaintenance)} dias`} tab="ativos" />
            ))}
            <Attention tone="warn" icon="receita" title={`${brl(kpi.gap)} a conferir`} detail="Diárias, volume e um serviço não previsto" tab="receita" />
            {kpi.estoque.map((c) => (
              <Attention key={c.item} tone="warn" icon="suprimentos" title={`Estoque baixo · ${c.item}`} detail={`${c.stock} ${c.unit} · mínimo ${c.minimum}`} />
            ))}
            <Attention tone="ok" icon="operacao" title="OS de hoje em preenchimento" detail="DEMO-0042 · dia 12 de 30" tab="operacao" />
          </ul>
        </section>
      </div>
    </div>
  );
}

/* ---------- indicador com minigráfico ---------- */
function KpiCard({
  label,
  value,
  hint,
  series,
  color,
  highlight,
  action,
}: {
  label: string;
  value: React.ReactNode;
  hint: string;
  series: number[];
  color: string;
  highlight?: boolean;
  action?: { label: string; tab: DemoTab };
}) {
  const max = Math.max(...series);
  const min = Math.min(...series);
  const pts = series.map((v, i) => `${(i / (series.length - 1)) * 100},${28 - ((v - min) / (max - min || 1)) * 24}`).join(" ");
  return (
    <div className={`flex flex-col gap-2 rounded-xl border p-5 ${highlight ? "border-slog-orange bg-[#fff4ea]" : "border-line bg-surface"}`}>
      <span className="text-sm text-muted">{label}</span>
      <div className="flex items-end justify-between gap-3">
        <span className="font-display text-4xl tabular-nums leading-none">{value}</span>
        <svg aria-hidden viewBox="0 0 100 30" preserveAspectRatio="none" className="h-9 w-24">
          <polyline points={pts} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted">{hint}</span>
        {action && (
          <button type="button" onClick={() => openDemoTab(action.tab)} className="min-h-9 text-xs font-semibold text-slog-blue underline-offset-4 hover:underline">
            {action.label} →
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- executado × medido ---------- */
function RevenueChart({ className = "" }: { className?: string }) {
  const [hover, setHover] = useState(MONTHLY.length - 1);
  const W = 640,
    H = 240,
    L = 44,
    R = 16,
    T = 16,
    B = 34;
  const all = MONTHLY.flatMap((m) => [m.executado, m.medido]);
  const lo = Math.floor(Math.min(...all) / 50) * 50 - 50;
  const hi = Math.ceil(Math.max(...all) / 50) * 50;
  const x = (i: number) => L + (i / (MONTHLY.length - 1)) * (W - L - R);
  const y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const line = (k: "executado" | "medido") => MONTHLY.map((m, i) => `${i ? "L" : "M"}${x(i)},${y(m[k])}`).join(" ");
  const band = `${line("executado")} ${[...MONTHLY].reverse().map((m, i) => `L${x(MONTHLY.length - 1 - i)},${y(m.medido)}`).join(" ")} Z`;
  const total = MONTHLY.reduce((a, m) => a + m.executado - m.medido, 0);
  const cur = MONTHLY[hover];
  const ticks = [lo, lo + (hi - lo) / 2, hi];

  return (
    <section aria-label="Executado e medido por mês" className={`rounded-xl border border-line bg-surface p-5 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-semibold">Executado × medido</h4>
          <p className="max-w-[44ch] text-sm text-muted">R$ mil por mês. A faixa laranja é o que foi executado e ainda não entrou na medição.</p>
        </div>
        <div className="shrink-0 text-right">
          <span className="font-display whitespace-nowrap text-2xl text-slog-orange">R$ {total} mil</span>
          <p className="text-xs text-muted">em 6 meses · exemplo fictício</p>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 h-auto w-full" role="img" aria-label={`Em ${cur.m}: executado ${cur.executado} mil, medido ${cur.medido} mil`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="rgba(17,20,24,0.1)" />
            <text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#535e6a">
              {t}
            </text>
          </g>
        ))}
        <path d={band} fill={ORANGE} fillOpacity="0.28" />
        <path d={line("medido")} fill="none" stroke="#111418" strokeWidth="2" strokeDasharray="5 4" />
        <path d={line("executado")} fill="none" stroke={BLUE} strokeWidth="3" strokeLinejoin="round" />
        <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} stroke="rgba(17,20,24,0.35)" strokeDasharray="3 3" />
        {MONTHLY.map((m, i) => (
          <g key={m.m}>
            <circle cx={x(i)} cy={y(m.executado)} r={i === hover ? 6 : 3.5} fill={BLUE} />
            <circle cx={x(i)} cy={y(m.medido)} r={i === hover ? 5 : 3} fill="#111418" />
            <text x={x(i)} y={H - 12} textAnchor="middle" fontSize="12" fontWeight={i === hover ? 700 : 400} fill={i === hover ? "#111418" : "#535e6a"}>
              {m.m}
            </text>
            <rect
              x={x(i) - (W - L - R) / (MONTHLY.length - 1) / 2}
              y={0}
              width={(W - L - R) / (MONTHLY.length - 1)}
              height={H}
              fill="transparent"
              onPointerEnter={() => setHover(i)}
              onClick={() => setHover(i)}
            />
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-3 text-sm" aria-live="polite">
        <span className="font-semibold">{cur.m}</span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slog-blue" /> Executado <strong className="tabular-nums">R$ {cur.executado} mil</strong>
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-ink" /> Medido <strong className="tabular-nums">R$ {cur.medido} mil</strong>
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slog-orange" /> A conferir <strong className="tabular-nums">R$ {cur.executado - cur.medido} mil</strong>
        </span>
        <span className="ml-auto flex gap-1">
          {MONTHLY.map((m, i) => (
            <button
              key={m.m}
              type="button"
              aria-pressed={i === hover}
              onClick={() => setHover(i)}
              className={`min-h-8 rounded-md px-2 text-xs ${i === hover ? "bg-ink text-white" : "text-muted hover:bg-surface-2"}`}
            >
              {m.m}
            </button>
          ))}
        </span>
      </div>
    </section>
  );
}

/* ---------- equipe em rosca ---------- */
function TeamDonut({ mobilizados, disponiveis, outros, className = "" }: { mobilizados: number; disponiveis: number; outros: number; className?: string }) {
  const parts = [
    { id: "campo", label: "Em campo", value: mobilizados, color: BLUE },
    { id: "disp", label: "Disponíveis", value: disponiveis, color: ORANGE },
    { id: "outros", label: "Folga, treinamento e outros", value: outros, color: GREY },
  ];
  const [sel, setSel] = useState("disp");
  const total = mobilizados + disponiveis + outros;
  const C = 2 * Math.PI * 40;
  const cur = parts.find((p) => p.id === sel)!;
  const segments = parts.map((p, i) => {
    const before = parts.slice(0, i).reduce((a, q) => a + q.value, 0);
    return { ...p, len: (p.value / total) * C, offset: -(before / total) * C };
  });
  return (
    <section aria-label="Equipe agora" className={`flex flex-col rounded-xl border border-line bg-surface p-5 ${className}`}>
      <h4 className="font-semibold">Equipe agora</h4>
      <div className="mt-2 flex flex-1 flex-col items-center justify-center gap-4 sm:flex-row xl:flex-col">
        <div className="relative h-44 w-44 shrink-0">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
            {segments.map((p) => (
              <circle
                key={p.id}
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke={p.color}
                strokeWidth={p.id === sel ? 15 : 10}
                strokeDasharray={`${Math.max(0, p.len - 1.5)} ${C}`}
                strokeDashoffset={p.offset}
                className="cursor-pointer transition-[stroke-width] duration-200"
                onClick={() => setSel(p.id)}
              />
            ))}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center" aria-live="polite">
            <span className="font-display text-4xl tabular-nums leading-none">{cur.value}</span>
            <span className="text-xs text-muted">de {total}</span>
          </div>
        </div>
        <ul className="flex w-full flex-col gap-1">
          {parts.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={p.id === sel}
                onClick={() => setSel(p.id)}
                className={`flex min-h-10 w-full items-center justify-between gap-3 rounded-md px-2 text-left text-sm ${p.id === sel ? "bg-surface-2 font-semibold" : "hover:bg-surface-2"}`}
              >
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm" style={{ background: p.color }} />
                  {p.label}
                </span>
                <span className="tabular-nums">{p.value}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" onClick={() => openDemoTab("pessoas")} className="mt-3 min-h-10 self-start text-sm font-semibold text-slog-blue underline-offset-4 hover:underline">
        Ver quem está disponível →
      </button>
    </section>
  );
}

/* ---------- calendário de operações ---------- */
const WINDOW_BEFORE = 12;
const WINDOW_DAYS = 36;

function span(o: Operation, idx: number) {
  if (o.status === "execucao" || o.status === "mobilizacao") {
    const start = addDays(DEMO_TODAY, -o.day);
    return { start, end: addDays(start, o.totalDays) };
  }
  const start = addDays(DEMO_TODAY, 3 + idx * 4);
  return { start, end: addDays(start, o.totalDays) };
}

export function OpsCalendar({ className = "", title = "Quem está onde", hint = "Operações em campo e próximas. Toque em uma barra." }: { className?: string; title?: string; hint?: string }) {
  const rows = useMemo(() => {
    let planned = 0;
    return OPERATIONS.filter((o) => ["execucao", "mobilizacao", "planejamento"].includes(o.status)).map((o) => {
      const s = span(o, o.status === "planejamento" ? planned++ : 0);
      return { op: o, ...s };
    });
  }, []);
  const [sel, setSel] = useState("DEMO-0042");
  const winStart = addDays(DEMO_TODAY, -WINDOW_BEFORE);
  const pct = (iso: string) => Math.max(0, Math.min(100, (daysBetween(winStart, iso) / WINDOW_DAYS) * 100));
  const todayPct = (WINDOW_BEFORE / WINDOW_DAYS) * 100;
  const cur = rows.find((r) => r.op.id === sel) ?? rows[0];
  const team = PROFESSIONALS.filter((p) => p.operationId === cur.op.id).length;
  const weeks = [0, 7, 14, 21, 28, 35].map((d) => addDays(winStart, d));

  return (
    <section aria-label="Operações no calendário" className={`rounded-xl border border-line bg-surface p-5 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-semibold">{title}</h4>
          <p className="text-sm text-muted">{hint}</p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm bg-slog-blue" /> Em execução
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm bg-slog-orange" /> Mobilização
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm border border-dashed border-ink/50" /> Planejada
          </span>
        </div>
      </div>

      <div className="scroll-x mt-4">
        <div className="relative min-w-[560px]">
          <div className="relative ml-[104px] h-6 text-[11px] text-muted">
            {weeks.map((w) => (
              <span key={w} className="absolute -translate-x-1/2 tabular-nums" style={{ left: `${pct(w)}%` }}>
                {w.slice(8, 10)}/{w.slice(5, 7)}
              </span>
            ))}
          </div>
          <div className="relative">
            <div aria-hidden className="absolute bottom-0 top-0 ml-[104px] w-[calc(100%-104px)]">
              <div className="absolute bottom-0 top-0 w-px bg-ink" style={{ left: `${todayPct}%` }} />
              <span className="label-mono absolute -top-1 -translate-x-1/2 rounded-sm bg-ink px-1.5 text-[9px] text-white" style={{ left: `${todayPct}%` }}>
                hoje
              </span>
            </div>
            <ul className="flex flex-col gap-1.5 pt-4">
              {rows.map((r) => {
                const left = pct(r.start);
                const width = Math.max(3, pct(r.end) - left);
                const on = r.op.id === sel;
                const style =
                  r.op.status === "execucao"
                    ? "bg-slog-blue text-white"
                    : r.op.status === "mobilizacao"
                      ? "bg-slog-orange text-ink"
                      : "border border-dashed border-ink/50 text-ink";
                return (
                  <li key={r.op.id} className="grid grid-cols-[104px_1fr] items-center">
                    <span className={`truncate pr-2 text-xs tabular-nums ${on ? "font-semibold" : "text-muted"}`}>{r.op.id}</span>
                    <div className="relative h-8 rounded-md bg-surface-2/60">
                      <button
                        type="button"
                        onClick={() => setSel(r.op.id)}
                        aria-pressed={on}
                        aria-label={`${r.op.id}, ${r.op.unit}, ${OP_STATUS[r.op.status].label}`}
                        className={`absolute inset-y-0.5 flex items-center overflow-hidden rounded-md px-2 text-left text-[11px] font-medium transition-transform ${style} ${on ? "ring-2 ring-ink ring-offset-1" : "hover:scale-y-110"}`}
                        style={{ left: `${left}%`, width: `${width}%` }}
                      >
                        <span className="truncate">{r.op.unit}</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-surface-2/60 p-4" aria-live="polite">
        <div>
          <span className="label-mono text-slog-blue">{cur.op.id}</span>
          <p className="font-semibold">
            {cur.op.unit} · {cur.op.service}
          </p>
          <p className="text-sm text-muted">{cur.op.detail}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone={OP_STATUS[cur.op.status].tone}>{OP_STATUS[cur.op.status].label}</Tag>
          <Tag>{MODALITY[cur.op.modality]}</Tag>
          <Tag>{team ? `${team} em campo` : "sem equipe ainda"}</Tag>
          <Tag>
            {dateBR(cur.start).slice(0, 5)} a {dateBR(cur.end).slice(0, 5)}
          </Tag>
          {cur.op.id === "DEMO-0042" && (
            <button type="button" onClick={() => openDemoTab("operacao")} className="min-h-9 text-sm font-semibold text-slog-blue underline-offset-4 hover:underline">
              Abrir a OS de hoje →
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- item de atenção ---------- */
export function Attention({ tone, icon, title, detail, tab }: { tone: "alert" | "warn" | "ok"; icon: Parameters<typeof Icon>[0]["name"]; title: string; detail: string; tab?: DemoTab }) {
  const color = tone === "alert" ? "bg-alert/10 text-alert" : tone === "warn" ? "bg-[#fff0e0] text-[#9a4200]" : "bg-ok/10 text-ok";
  const inner = (
    <>
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${color}`}>
        <Icon name={icon} size={18} />
      </span>
      <span className="flex-1">
        <span className="block text-sm font-medium leading-tight">{title}</span>
        <span className="block text-xs text-muted">{detail}</span>
      </span>
      {tab && <span aria-hidden className="text-muted">→</span>}
    </>
  );
  return (
    <li>
      {tab ? (
        <button type="button" onClick={() => openDemoTab(tab)} className="flex min-h-14 w-full items-center gap-3 rounded-md py-2 text-left hover:bg-surface-2/70">
          {inner}
        </button>
      ) : (
        <div className="flex min-h-14 items-center gap-3 py-2">{inner}</div>
      )}
    </li>
  );
}
