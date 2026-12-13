"use client";

import { useEffect, useState } from "react";
import { Accent, SectionHead } from "@/components/v02/ui";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/primitives";
import { Simulation } from "@/components/v02/Simulation";
import { People } from "@/components/sections/People";
import { Operations } from "@/components/sections/Operations";
import { Revenue } from "@/components/sections/Revenue";
import { DashboardV2 } from "@/components/v02/DashboardV2";
import { PROFESSIONALS, DEMO_TODAY } from "@/data/demo";
import { expiringQualifications } from "@/lib/teamMatch";
import { DEMO_TAB_EVENT, type DemoTab } from "@/lib/scrollTo";

/* ============================================================
   CHAPTER 04 · UMA OPERAÇÃO CONECTADA
   Uma só experiência no lugar das demonstrações isoladas: cinco
   momentos dentro da mesma janela. Cada momento diz em que fase do
   roadmap entra (Fase 01 = implantação inicial). Dados fictícios.
   ============================================================ */
type MomentId = "comercial" | "planejamento" | "execucao" | "documentacao" | "resultado";
type Moment = { id: MomentId; n: string; name: string; icon: IconName; phase: 1 | 2 | 3 | 4; lead: string; views?: { id: string; label: string }[] };

const MOMENTS: Moment[] = [
  { id: "comercial", n: "01", name: "Comercial", icon: "propostas", phase: 1, lead: "As propostas continuam entrando pelo Forms. O SLOG ONE identifica o aceite e encaminha a abertura da OS." },
  {
    id: "planejamento",
    n: "02",
    name: "Planejamento",
    icon: "pessoas",
    phase: 1,
    lead: "Fila operacional, folgas, funções e validades definem a equipe sugerida. A confirmação é sempre humana.",
    views: [
      { id: "fila", label: "Fila e convocação" },
      { id: "escala", label: "Escala e validades" },
    ],
  },
  { id: "execucao", n: "03", name: "Execução", icon: "operacao", phase: 2, lead: "RDO digital no celular, com horários, stand-by, evidências e assinaturas, funcionando sem sinal e sincronizando depois." },
  { id: "documentacao", n: "04", name: "Documentação", icon: "documentos", phase: 3, lead: "Evidências organizadas e minutas de certificado de serviço e relatório técnico, aprovadas por quem responde por elas." },
  {
    id: "resultado",
    n: "05",
    name: "Resultado",
    icon: "receita",
    phase: 4,
    lead: "Boletim de medição, conferência do executado, pendências, prazos e indicadores. Divergências viram alerta para revisão comercial.",
    views: [
      { id: "conferencia", label: "Conferência" },
      { id: "painel", label: "Painel de gestão" },
    ],
  },
];

const PHASE_LABEL: Record<number, string> = { 1: "Fase 01 · implantação inicial", 2: "Fase 02 · Field Intelligence", 3: "Fase 03 · Document Intelligence", 4: "Fase 04 · Management & Revenue" };

/* links antigos (#demonstracao, openDemoTab) caem no momento equivalente */
const TAB_TO_MOMENT: Partial<Record<DemoTab, MomentId>> = { propostas: "comercial", pessoas: "planejamento", operacao: "execucao", receita: "resultado", central: "resultado" };

export function Journey() {
  const [cur, setCur] = useState<MomentId>("comercial");
  const [view, setView] = useState<Record<string, string>>({ planejamento: "fila", resultado: "conferencia" });
  const m = MOMENTS.find((x) => x.id === cur)!;
  const idx = MOMENTS.indexOf(m);

  useEffect(() => {
    const on = (e: Event) => {
      const t = TAB_TO_MOMENT[(e as CustomEvent<DemoTab>).detail];
      if (t) setCur(t);
    };
    window.addEventListener(DEMO_TAB_EVENT, on);
    return () => window.removeEventListener(DEMO_TAB_EVENT, on);
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = MOMENTS[(idx + (e.key === "ArrowRight" ? 1 : MOMENTS.length - 1)) % MOMENTS.length];
    setCur(next.id);
    document.getElementById(`jm-${next.id}`)?.focus();
  };

  return (
    <section id="operacao" aria-labelledby="operacao-title" className="theme-cobalt relative overflow-clip bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(120%_80%_at_80%_0%,rgba(255,255,255,.14),transparent_60%)]" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHead
            className="lg:col-span-7"
            n="04"
            label="Uma operação conectada"
            title={
              <span id="operacao-title">
                Da proposta ao <Accent>resultado</Accent>, num só fluxo.
              </span>
            }
          />
          <p className="max-w-[46ch] text-lg leading-relaxed text-muted lg:col-span-5">Cinco momentos da operação. Clique em cada um: a demonstração muda dentro da mesma janela.</p>
        </div>

        {/* linha do tempo */}
        <div role="tablist" aria-label="Momentos da operação" onKeyDown={onKey} className="scroll-x -mx-5 mt-12 px-5 md:mx-0 md:px-0">
          <ol className="relative grid min-w-[680px] grid-cols-5 gap-3">
            <span aria-hidden className="absolute left-0 right-0 top-[22px] h-px bg-white/25" />
            <span aria-hidden className="absolute left-0 top-[22px] h-px origin-left bg-[#ff6000] transition-transform duration-500" style={{ width: "100%", transform: `scaleX(${(idx + 0.5) / MOMENTS.length})` }} />
            {MOMENTS.map((x, i) => {
              const on = x.id === cur;
              return (
                <li key={x.id} className="relative">
                  <button
                    id={`jm-${x.id}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="jm-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setCur(x.id)}
                    className="group flex w-full flex-col items-start gap-3 text-left"
                  >
                    <span
                      className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                        on ? "border-[#ff6000] bg-[#ff6000] text-white" : i < idx ? "border-white bg-white text-[#082c9c]" : "border-white/40 bg-[#082c9c] text-white/80 group-hover:border-white"
                      }`}
                    >
                      <Icon name={x.icon} size={18} />
                    </span>
                    <span className="flex flex-col">
                      <span className="v2-mono text-[11px] text-white/60">
                        {x.n} · {x.phase === 1 ? "Fase 01" : `Fase 0${x.phase}`}
                      </span>
                      <span className={`text-lg tracking-[-0.015em] ${on ? "text-white" : "text-white/70 group-hover:text-white"}`}>{x.name}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* janela */}
        <div className="theme-light v3-window mt-8 overflow-hidden rounded-[24px] bg-background text-foreground">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 md:px-6">
            <span className="flex items-center gap-2 whitespace-nowrap text-[15px] tracking-[-0.02em]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/slog-symbol-color.svg" alt="" width={20} height={20} />
              SLOG ONE
              <span className="text-muted">/ {m.name}</span>
            </span>
            <span className="flex flex-wrap items-center gap-2">
              <span className={`v2-mono rounded-full px-3 py-1 text-[11px] ${m.phase === 1 ? "bg-[#ff6000] text-white" : "border border-line text-muted"}`}>{PHASE_LABEL[m.phase]}</span>
              <span className="v2-mono flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[11px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
                dados fictícios
              </span>
            </span>
          </div>

          <div id="jm-panel" role="tabpanel" aria-labelledby={`jm-${cur}`} key={cur} className="v2-panel-in min-w-0 p-4 md:p-6">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <p className="max-w-[70ch] leading-relaxed text-muted">{m.lead}</p>
              {m.views && (
                <div role="group" aria-label="Visão" className="flex gap-1 rounded-full border border-line bg-surface p-1">
                  {m.views.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      aria-pressed={view[m.id] === v.id}
                      onClick={() => setView((s) => ({ ...s, [m.id]: v.id }))}
                      className={`min-h-9 rounded-full px-4 text-sm transition-colors ${view[m.id] === v.id ? "bg-[#161b22] text-white" : "text-muted hover:text-foreground"}`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div data-lenis-prevent className="journey-stage -mx-1 max-h-[min(72vh,720px)] overflow-y-auto overscroll-contain px-1 pb-1">
            {cur === "comercial" && <CommercialStep onNext={() => setCur("planejamento")} />}
            {cur === "planejamento" && (view.planejamento === "fila" ? <Simulation embedded startAt={1} /> : <People />)}
            {cur === "execucao" && (
              <>
                <FieldNotes />
                <Operations />
              </>
            )}
            {cur === "documentacao" && <DocsStep />}
            {cur === "resultado" && (view.resultado === "conferencia" ? <Revenue /> : <DashboardV2 />)}
            </div>
          </div>
        </div>
        <p className="mt-5 text-sm text-muted">Interfaces demonstrativas. O desenho final sai da auditoria das ferramentas e da validação com o time de operações.</p>
      </div>
    </section>
  );
}

/* ---------- 01 · Comercial ---------- */
const PROPOSALS = [
  { id: "PROP-20261209-0068", client: "Cliente Demo B", service: "Limpeza de tanque de água", status: "Enviada" },
  { id: "PROP-20261210-0069", client: "Cliente Demo D", service: "Limpeza de dutos e coifas", status: "Em revisão" },
  { id: "PROP-20261211-0070", client: "Cliente Demo C", service: "Desobstrução de linhas", status: "Enviada" },
  { id: "PROP-20261212-0071", client: "Cliente Demo A", service: "Limpeza de tanque · espaço confinado", status: "Aceita" },
];

function CommercialStep({ onNext }: { onNext: () => void }) {
  const [opened, setOpened] = useState(false);
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="overflow-hidden rounded-[18px] border border-line bg-surface lg:col-span-8">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="font-medium">Propostas · respostas do Forms</span>
          <span className="v2-mono text-[11px] text-muted">lido da planilha atual</span>
        </div>
        <ul>
          {PROPOSALS.map((p) => {
            const ok = p.status === "Aceita";
            return (
              <li key={p.id} className={`grid grid-cols-[1fr_auto] items-center gap-3 border-b border-line px-4 py-3 text-sm last:border-b-0 ${ok ? "bg-[#ff6000]/[0.06]" : ""}`}>
                <span>
                  <span className="v2-mono block text-[11px] text-muted">{p.id}</span>
                  <span className="font-medium">{p.client}</span> <span className="text-muted">· {p.service}</span>
                </span>
                <Tag tone={ok ? "ok" : p.status === "Em revisão" ? "warn" : "neutral"}>{p.status}</Tag>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex flex-col gap-3 rounded-[18px] border border-line bg-[#e9ebee] p-5 lg:col-span-4">
        <p className="v2-mono text-[11px] text-muted">Aceite identificado</p>
        <p className="text-lg leading-snug">PROP-20261212-0071 · Cliente Demo A</p>
        {!opened ? (
          <button type="button" onClick={() => setOpened(true)} className="mt-2 min-h-11 self-start rounded-full bg-[#161b22] px-5 text-sm font-medium text-white">
            Abrir OS
          </button>
        ) : (
          <div className="v2-panel-in flex flex-col gap-3">
            <div className="rounded-[14px] bg-surface p-4">
              <p className="v2-mono text-[11px] text-muted">Ordem de serviço</p>
              <p className="mt-1 text-2xl font-light tracking-[-0.02em]">OS 0071/2026</p>
              <p className="mt-1 text-sm text-muted">Número gerado uma única vez e ligado à proposta.</p>
            </div>
            <button type="button" onClick={onNext} className="min-h-11 self-start rounded-full bg-[#ff6000] px-5 text-sm font-medium text-white">
              Seguir para o planejamento →
            </button>
          </div>
        )}
        <p className="mt-auto pt-3 text-xs leading-relaxed text-muted">O Forms usado pela equipe continua como entrada. Cliente e embarcação vêm do cadastro, sem redigitação.</p>
      </div>
    </div>
  );
}

/* ---------- 03 · Execução: o que é previsto para o campo ---------- */
function FieldNotes() {
  const pts = [0, 6, 14, 24, 35, 45, 54, 62, 70, 78];
  const real = [0, 5, 12, 21, 30, 41];
  const path = (arr: number[]) => arr.map((v, i) => `${i ? "L" : "M"}${(i / (pts.length - 1)) * 200} ${80 - v * 0.8}`).join(" ");
  return (
    <div className="mb-4 grid gap-3 md:grid-cols-3">
      <Note title="Offline" text="O RDO funciona sem sinal e sincroniza ao voltar a conexão, sem perda de registro." />
      <Note title="Horários e stand-by" text="Paradas registradas com motivo, para a medição tratar conforme o contrato." />
      <div className="rounded-[16px] border border-line bg-surface p-4">
        <p className="flex items-center justify-between text-sm font-medium">
          Curva S · tanque 15 <span className="v2-mono text-[10px] text-muted">a validar</span>
        </p>
        <svg viewBox="0 0 200 84" className="mt-2 h-16 w-full" aria-label="Curva S prevista e realizada, demonstrativa">
          <path d={path(pts)} fill="none" stroke="#c4c9cf" strokeWidth="1.6" strokeDasharray="4 4" />
          <path d={path(real)} fill="none" stroke="#082c9c" strokeWidth="2.2" />
        </svg>
        <p className="text-xs text-muted">Previsto × realizado. Uso do modelo 3D depende de validação técnica.</p>
      </div>
    </div>
  );
}

function Note({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[16px] border border-line bg-surface p-4">
      <p className="text-sm font-medium">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}

/* ---------- 04 · Documentação ---------- */
function DocsStep() {
  const alerts = expiringQualifications(PROFESSIONALS, DEMO_TODAY).slice(0, 5);
  const docs = [
    { t: "Evidências fotográficas", s: "36 registros organizados por tanque e dia", tag: <Tag tone="ok">Organizado</Tag> },
    { t: "Certificado de serviço", s: "Pré-preenchido com OS, tanque, datas e equipe", tag: <Tag tone="warn">Minuta · aguarda aprovação</Tag> },
    { t: "Relatório técnico", s: "Minuta montada a partir dos RDOs e das fotos", tag: <Tag tone="warn">Minuta · revisão técnica</Tag> },
    { t: "Versões e aprovações", s: "Quem revisou, quando e o que mudou", tag: <Tag>Registro</Tag> },
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <ul className="overflow-hidden rounded-[18px] border border-line bg-surface lg:col-span-7">
        <li className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="font-medium">DEMO-0042 · documentos da operação</span>
          <span className="v2-mono text-[11px] text-muted">FPSO Demo Alfa</span>
        </li>
        {docs.map((d) => (
          <li key={d.t} className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 text-sm last:border-b-0">
            <span>
              <span className="font-medium">{d.t}</span>
              <span className="block text-muted">{d.s}</span>
            </span>
            {d.tag}
          </li>
        ))}
      </ul>
      <div className="rounded-[18px] border border-line bg-[#e9ebee] p-5 lg:col-span-5">
        <p className="font-medium">Validade dos treinamentos</p>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {alerts.map((a) => (
            <li key={`${a.pro.id}-${a.code}`} className="flex items-center justify-between gap-2 rounded-[12px] bg-surface px-3 py-2">
              <span>
                {a.pro.name} <span className="v2-mono text-[11px] text-muted">· {a.code}</span>
              </span>
              {a.daysLeft < 0 ? <Tag tone="alert">Vencido</Tag> : <Tag tone="warn">{a.daysLeft} dias</Tag>}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-muted">O SLOG ONE controla a validade dos certificados de treinamento. Ele não emite certificado de NR.</p>
      </div>
    </div>
  );
}
