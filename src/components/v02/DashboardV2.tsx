"use client";

import { useMemo, useState } from "react";
import { CountUp, useInView } from "@/components/v02/motion";
import { Attention, OpsCalendar } from "@/components/sections/Dashboard";
import { ASSETS, CONSUMABLES, DEMO_TODAY, MONTHLY, OPERATIONS, PROFESSIONALS } from "@/data/demo";
import { RECON_ITEMS } from "@/data/revenue";
import { daysBetween, expiringQualifications } from "@/lib/teamMatch";
import { reconRows, reconSummary } from "@/lib/reconciliation";
import { brl, dateBR } from "@/lib/format";
import { openDemoTab, type DemoTab } from "@/lib/scrollTo";

/* CENTRAL DE OPERAÇÕES · V02
   Superfícies minerais, números leves, um único indicador com sinal.
   Gráficos em SVG: linha com pinos e área hachurada, arcos concêntricos. */
const CARBON = "#161b22";
const STEEL = "#636b75";
const TITANIUM = "#c4c9cf";
const SIGNAL = "#ff6000";
const COBALT = "#082c9c";
const NAVY = "#071426";

export function DashboardV2() {
  const k = useMemo(() => {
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
  const last = MONTHLY[MONTHLY.length - 1];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <h3 className="text-[28px] font-light tracking-[-0.025em]">Central de operações</h3>
          <p className="text-[13px] text-muted">Visão geral da operação · referência {dateBR(DEMO_TODAY)}</p>
        </div>
        <p className="v2-mono flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-[11px] text-muted">
          <span className="v3-live h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
          Painel simulado · atualiza com os registros de campo
        </p>
      </div>

      <div className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line shadow-[0_14px_30px_-24px_rgba(7,20,38,.4)] sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label="Operações em campo" num={k.emCampo} foot={`${OPERATIONS.length} na carteira`} />
        <Kpi label="Profissionais disponíveis" num={k.disponiveis} foot={`de ${PROFESSIONALS.length} · ${k.mobilizados} em campo`} action={{ label: "Compor equipe", tab: "pessoas" }} />
        <Kpi label="Executado a conferir" num={k.gap} format={brl} foot="1 operação em revisão" signal action={{ label: "Conferir", tab: "receita" }} />
        <Kpi label="Propostas no mês" num={last.propostas} foot={`${last.aprovadas} aprovadas`} action={{ label: "Nova proposta", tab: "propostas" }} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.7fr_1fr]">
        <RevenueLine />
        <TeamArcs mobilizados={k.mobilizados} disponiveis={k.disponiveis} outros={k.outros} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.7fr_1fr]">
        <OpsCalendar title="Operações em andamento e programadas" hint="Selecione uma barra para ver os dados da operação." />
        <section aria-label="Pontos de atenção" className="flex flex-col rounded-[14px] border border-line bg-white p-5 shadow-[0_14px_30px_-24px_rgba(7,20,38,.4)]">
          <h4 className="font-medium">Pontos de atenção</h4>
          <ul className="mt-3 flex flex-1 flex-col divide-y divide-line">
            <Attention tone="alert" icon="treinamentos" title={`${k.vencidos} treinamentos vencidos`} detail={`${k.treinamentos} vencem em até 60 dias`} tab="pessoas" />
            {k.preventivas.map((a) => (
              <Attention key={a.tag} tone="alert" icon="ativos" title={`Preventiva em atraso · ${a.tag}`} detail={`${a.name} · ${-daysBetween(DEMO_TODAY, a.nextMaintenance)} dias`} tab="ativos" />
            ))}
            <Attention tone="warn" icon="receita" title={`${brl(k.gap)} a conferir`} detail="Diárias, volume e um serviço não previsto" tab="receita" />
            {k.estoque.map((c) => (
              <Attention key={c.item} tone="warn" icon="suprimentos" title={`Estoque abaixo do mínimo · ${c.item}`} detail={`${c.stock} ${c.unit} · mínimo ${c.minimum}`} />
            ))}
            <Attention tone="ok" icon="operacao" title="Ordem de serviço do dia em registro" detail="DEMO-0042 · dia 12 de 30" tab="operacao" />
          </ul>
        </section>
      </div>
    </div>
  );
}

function Kpi({ label, num, format, foot, signal, action }: { label: string; num: number; format?: (n: number) => string; foot: string; signal?: boolean; action?: { label: string; tab: DemoTab } }) {
  return (
    <div className="group relative flex flex-col gap-1.5 p-5 transition-colors duration-200" style={{ background: signal ? "color-mix(in srgb, #ff6000 10%, #ffffff)" : "#ffffff" }}>
      {signal && <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-[#ff6000]" />}
      <span className="flex items-center gap-2 text-[13px] text-muted">
        {signal && <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />}
        {label}
      </span>
      <span className="text-[40px] font-light leading-none tracking-[-0.03em] tabular-nums">
        <CountUp to={num} format={format} />
      </span>
      <span className="flex flex-wrap items-center justify-between gap-x-2">
        <span className="v2-mono text-xs text-muted">{foot}</span>
        {action && (
          <button type="button" onClick={() => openDemoTab(action.tab)} className="min-h-9 whitespace-nowrap text-xs font-medium text-[#082c9c] underline-offset-4 hover:underline">
            {action.label} <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </button>
        )}
      </span>
    </div>
  );
}

/* ---------- executado e medido: linha com pinos e diferença hachurada ---------- */
function RevenueLine() {
  const [sel, setSel] = useState(MONTHLY.length - 2);
  const W = 640,
    H = 250,
    L = 14,
    R = 14,
    T = 26,
    B = 32;
  const all = MONTHLY.flatMap((m) => [m.executado, m.medido]);
  const lo = Math.min(...all) - 40;
  const hi = Math.max(...all) + 24;
  const x = (i: number) => L + (i / (MONTHLY.length - 1)) * (W - L - R);
  const y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const line = (key: "executado" | "medido") => MONTHLY.map((m, i) => `${i ? "L" : "M"}${x(i)},${y(m[key])}`).join(" ");
  const band = `${line("executado")} ${[...MONTHLY].reverse().map((m, i) => `L${x(MONTHLY.length - 1 - i)},${y(m.medido)}`).join(" ")} Z`;
  const total = MONTHLY.reduce((a, m) => a + m.executado - m.medido, 0);
  const cur = MONTHLY[sel];
  const step = (W - L - R) / (MONTHLY.length - 1);
  const tipX = Math.min(W - 128, Math.max(4, x(sel) - 60));
  const [ref, seen] = useInView<HTMLElement>("0px 0px -15% 0px");
  const move = "transform .35s cubic-bezier(.2,.7,.2,1)";

  return (
    <section ref={ref} aria-label="Executado e medido por mês" className="rounded-[14px] border border-line bg-white p-5 shadow-[0_14px_30px_-24px_rgba(7,20,38,.4)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="font-medium">Executado e medido</h4>
          <p className="max-w-[46ch] text-[13px] text-muted">R$ mil por mês. A área hachurada indica valores executados ainda não incluídos em medição.</p>
        </div>
        <p className="shrink-0 whitespace-nowrap text-right text-[28px] font-light leading-none tracking-[-0.03em]">
          {total}
          <span className="block pt-1 text-xs text-muted">mil a conferir em 6 meses</span>
        </p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 h-auto w-full" role="img" aria-label={`${cur.m}: executado ${cur.executado} mil, medido ${cur.medido} mil`}>
        <defs>
          <pattern id="v2-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke={SIGNAL} strokeWidth="2.2" />
          </pattern>
        </defs>
        {MONTHLY.map((m, i) => (
          <g key={m.m}>
            <line x1={x(i)} x2={x(i)} y1={T} y2={H - B} stroke={i === sel ? COBALT : TITANIUM} strokeDasharray={i === sel ? "0" : "2 5"} />
            <circle cx={x(i)} cy={T} r="3" fill={i === sel ? COBALT : TITANIUM} />
            <text x={x(i)} y={H - 9} textAnchor={i === 0 ? "start" : i === MONTHLY.length - 1 ? "end" : "middle"} fontSize="12" fill={i === sel ? CARBON : STEEL} className="v2-mono">
              {m.m}
            </text>
          </g>
        ))}
        <path d={band} fill="url(#v2-hatch)" style={{ opacity: seen ? 0.5 : 0, transition: "opacity .8s ease .9s" }} />
        {seen && <path d={line("medido")} pathLength={1} fill="none" stroke={STEEL} strokeWidth="1.6" className="v3-draw" style={{ "--len": 1, animationDelay: ".15s" } as React.CSSProperties} />}
        {seen && <path d={line("executado")} pathLength={1} fill="none" stroke={COBALT} strokeWidth="2.4" strokeLinejoin="round" className="v3-draw" style={{ "--len": 1 } as React.CSSProperties} />}
        <circle r="5" fill={COBALT} stroke="#fff" strokeWidth="2" style={{ transform: `translate(${x(sel)}px, ${y(cur.executado)}px)`, transition: move, opacity: seen ? 1 : 0 }} />
        <circle r="4" fill="#fff" stroke={STEEL} strokeWidth="1.6" style={{ transform: `translate(${x(sel)}px, ${y(cur.medido)}px)`, transition: move, opacity: seen ? 1 : 0 }} />
        <g style={{ pointerEvents: "none", transform: `translate(${tipX}px, ${Math.max(2, y(cur.executado) - 54)}px)`, transition: move, opacity: seen ? 1 : 0 }}>
          <rect width="124" height="40" rx="10" fill={NAVY} />
          <text x="12" y="16" fontSize="10" fill="#c4c9cf" className="v2-mono">
            {cur.m} · a conferir
          </text>
          <text x="12" y="32" fontSize="14" fill="#fff">
            R$ {cur.executado - cur.medido} mil
          </text>
        </g>
        {MONTHLY.map((m, i) => (
          <rect key={`h-${m.m}`} x={x(i) - step / 2} y={0} width={step} height={H} fill="transparent" onPointerEnter={() => setSel(i)} onClick={() => setSel(i)} />
        ))}
      </svg>
      <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-3 text-[13px]" aria-live="polite">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-4 bg-[#082c9c]" /> Executado <strong className="v2-mono font-medium tabular-nums">{cur.executado}</strong>
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-4 bg-[#636b75]" /> Medido <strong className="v2-mono font-medium tabular-nums">{cur.medido}</strong>
        </span>
        <span className="ml-auto flex gap-1">
          {MONTHLY.map((m, i) => (
            <button key={m.m} type="button" aria-pressed={i === sel} onClick={() => setSel(i)} className={`min-h-8 rounded-full px-2.5 text-xs transition-colors ${i === sel ? "bg-[#082c9c] text-white" : "text-muted hover:bg-surface-2"}`}>
              {m.m}
            </button>
          ))}
        </span>
      </div>
    </section>
  );
}

/* ---------- equipe em arcos concêntricos ---------- */
function TeamArcs({ mobilizados, disponiveis, outros }: { mobilizados: number; disponiveis: number; outros: number }) {
  const total = mobilizados + disponiveis + outros;
  const parts = [
    { id: "campo", label: "Em campo", v: mobilizados, r: 86, c: COBALT },
    { id: "disp", label: "Disponíveis", v: disponiveis, r: 64, c: SIGNAL },
    { id: "outros", label: "Folga, treinamento e outros", v: outros, r: 42, c: STEEL },
  ];
  const [sel, setSel] = useState("disp");
  const [ref, seen] = useInView<HTMLElement>("0px 0px -15% 0px");
  const cur = parts.find((p) => p.id === sel)!;
  const arc = (r: number, f: number) => {
    const a = Math.PI * (1 - f);
    return `M${100 - r} 100 A${r} ${r} 0 0 1 ${100 + r * Math.cos(a)} ${100 - r * Math.sin(a)}`;
  };
  return (
    <section ref={ref} aria-label="Equipe" className="flex flex-col rounded-[14px] border border-line bg-white p-5 shadow-[0_14px_30px_-24px_rgba(7,20,38,.4)]">
      <h4 className="font-medium">Equipe</h4>
      <svg viewBox="0 0 200 112" className="mx-auto mt-3 h-auto w-full max-w-[420px]" role="img" aria-label={`${mobilizados} em campo, ${disponiveis} disponíveis, ${outros} em outras situações`}>
        {parts.map((p) => (
          <g key={p.id} onClick={() => setSel(p.id)} className="cursor-pointer">
            <path d={arc(p.r, 1)} fill="none" stroke={TITANIUM} strokeWidth={p.id === sel ? 10 : 8} strokeLinecap="round" opacity="0.4" />
            <path d={arc(p.r, 1)} pathLength={1} fill="none" stroke={p.c} strokeWidth={p.id === sel ? 10 : 8} strokeLinecap="round" strokeDasharray="1" strokeDashoffset={seen ? 1 - p.v / total : 1} style={{ transition: "stroke-width .2s, stroke-dashoffset 1.2s cubic-bezier(.3,.7,.2,1)" }} />
          </g>
        ))}
        <text x="100" y="97" textAnchor="middle" fontSize="24" fontWeight="300" fill={CARBON}>
          {cur.v}
        </text>
      </svg>
      <ul className="mt-3 flex flex-col text-[13px]">
        {parts.map((p) => (
          <li key={p.id}>
            <button type="button" aria-pressed={p.id === sel} onClick={() => setSel(p.id)} className={`flex min-h-10 w-full items-center justify-between gap-3 border-t border-line px-1 text-left ${p.id === sel ? "font-medium" : ""}`}>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: p.c }} />
                {p.label}
              </span>
              <span className="v2-mono tabular-nums">{p.v}</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => openDemoTab("pessoas")} className="mt-3 min-h-10 self-start text-[13px] font-medium underline-offset-4 hover:underline">
        Consultar disponibilidade →
      </button>
    </section>
  );
}
