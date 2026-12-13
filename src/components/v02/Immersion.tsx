"use client";

import { useEffect, useRef, useState } from "react";
import { Accent, SectionHead } from "@/components/v02/ui";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SessionToolbar } from "@/components/meeting/SessionToolbar";
import { Discovery } from "@/components/sections/Discovery";
import { DataRoom } from "@/components/sections/DataRoom";
import { DEPARTMENTS, DISCOVERY_QUESTIONS } from "@/data/discovery";
import { useMeetingSession } from "@/lib/useMeetingSession";
import { dataroomProgress, discoveryProgress } from "@/lib/session";
import { useInView } from "@/components/v02/motion";

/* ============================================================
   06 · IMERSÃO ESTRATÉGICA
   Os departamentos aparecem como um mapa. Perguntas e materiais ficam
   em um espaço de trabalho aberto por interação, para não transformar
   a página em formulário. Questionários, persistência local e
   exportação são os mesmos da V01.
   ============================================================ */
const MATERIALS = "materiais";

const DEPT_ICON: Record<string, IconName> = {
  comercial: "propostas",
  operacoes: "operacao",
  pessoas: "pessoas",
  ativos: "ativos",
  financeiro: "financeiro",
  qhse: "documentos",
  diretoria: "ia",
};

const DEPT_SCOPE: Record<string, string> = {
  comercial: "Entrada da demanda, precificação, versões e aprovação de propostas.",
  operacoes: "Ordem de serviço diária, evidências, serviços adicionais e encerramento.",
  pessoas: "Escala, disponibilidade, qualificações e liberação de mobilização.",
  ativos: "Inventário, utilização, manutenção, estoque e compras.",
  financeiro: "Medição, conferência do executado, faturamento, custos e margem.",
  qhse: "Procedimentos, documentos de segurança, treinamentos e rastreabilidade.",
  diretoria: "Prioridades, piloto, sistemas existentes e critérios de aceite.",
};

function Ring({ pct }: { pct: number }) {
  const r = 17;
  const c = 2 * Math.PI * r;
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden className="-rotate-90">
      <circle cx="22" cy="22" r={r} fill="none" stroke="#c4c9cf" strokeWidth="2" opacity="0.7" />
      <circle cx="22" cy="22" r={r} fill="none" stroke="#ff6000" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} style={{ transition: "stroke-dashoffset .5s ease" }} />
    </svg>
  );
}

export function Immersion() {
  const { session } = useMeetingSession();
  const [ws, setWs] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [gridRef, seen] = useInView<HTMLUListElement>();
  const d = discoveryProgress(session);
  const r = dataroomProgress(session);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (ws && !el.open) el.showModal();
    if (ws) scrollRef.current?.scrollTo({ top: 0 });
  }, [ws]);

  const tabs = [...DEPARTMENTS.map((x) => ({ id: x.id, label: x.name })), { id: MATERIALS, label: "Materiais de referência" }];
  const current = DEPARTMENTS.find((x) => x.id === ws);

  return (
    <section id="imersao" aria-labelledby="imersao-title" className="theme-cobalt relative overflow-clip bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_10%_0%,rgba(255,255,255,.12),transparent_60%)]" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHead
            className="lg:col-span-7"
            n="07"
            label="Imersão estratégica"
            title={
              <span id="imersao-title">
                Imersão estratégica e <Accent>operacional</Accent>.
              </span>
            }
            lead="O sistema será construído a partir da operação real. A imersão percorre cada departamento para registrar processos, responsáveis e materiais de referência."
          />
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-line bg-line backdrop-blur-sm lg:col-span-5" aria-live="polite">
            <div className="bg-white/[0.06] p-5">
              <dt className="v2-mono text-[11px] text-muted">Tópicos registrados</dt>
              <dd className="mt-2 text-[40px] font-light leading-none tracking-[-0.04em] tabular-nums">
                {d.done}
                <span className="text-xl text-muted"> / {d.total}</span>
              </dd>
            </div>
            <div className="bg-white/[0.06] p-5">
              <dt className="v2-mono text-[11px] text-muted">Materiais recebidos</dt>
              <dd className="mt-2 text-[40px] font-light leading-none tracking-[-0.04em] tabular-nums">
                {r.done}
                <span className="text-xl text-muted"> / {r.total}</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* mapa de departamentos */}
        <ul className={`v3-stagger mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 ${seen ? "is-in" : ""}`} ref={gridRef}>
          {DEPARTMENTS.map((dep, i) => {
            const ids = DISCOVERY_QUESTIONS.filter((q) => q.dept === dep.id).map((q) => q.id);
            const p = discoveryProgress(session, ids);
            return (
              <li key={dep.id}>
                <button
                  type="button"
                  onClick={() => setWs(dep.id)}
                  aria-haspopup="dialog"
                  className="theme-light group flex h-full min-h-[232px] w-full flex-col rounded-[20px] bg-white p-5 text-left text-foreground shadow-[0_20px_40px_-28px_rgba(7,20,38,.7)] transition-[box-shadow,translate] duration-200 hover:-translate-y-1 hover:shadow-[0_30px_50px_-26px_rgba(7,20,38,.85)]"
                >
                  <span className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e9ebee] text-[#082c9c] transition-colors group-hover:bg-[#082c9c] group-hover:text-white">
                      <Icon name={DEPT_ICON[dep.id] ?? "documentos"} size={20} />
                    </span>
                    <span className="relative flex items-center justify-center">
                      <Ring pct={p.pct} />
                      <span className="v2-mono absolute text-[10px] tabular-nums text-muted">
                        {p.done}/{p.total}
                      </span>
                    </span>
                  </span>
                  <span className="v2-mono mt-6 text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1 text-xl leading-tight tracking-[-0.02em]">{dep.name}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{DEPT_SCOPE[dep.id]}</span>
                  <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-medium">
                    Abrir roteiro
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setWs(MATERIALS)}
              aria-haspopup="dialog"
              className="group flex h-full min-h-[232px] w-full flex-col rounded-[20px] bg-[#071426] p-5 text-left text-[#f4f5f6] shadow-[0_20px_40px_-28px_rgba(7,20,38,.7)] transition-[translate,box-shadow] duration-200 hover:-translate-y-1"
            >
              <span className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                  <Icon name="documentos" size={20} />
                </span>
                <span className="v2-mono text-[11px] text-white/60 tabular-nums">
                  {r.done}/{r.total}
                </span>
              </span>
              <span className="v2-mono mt-6 text-[11px] text-white/60">Apoio</span>
              <span className="mt-1 text-xl leading-tight tracking-[-0.02em]">Materiais de referência</span>
              <span className="mt-2 text-sm leading-relaxed text-white/70">Documentos, modelos e amostras que orientam o desenho do sistema.</span>
              <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-medium">
                Abrir lista
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </button>
          </li>
        </ul>

        <p className="mt-6 flex max-w-[84ch] items-start gap-3 text-sm leading-relaxed text-muted">
          <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff6000]" />
          Os registros ficam apenas neste navegador e não são sincronizados. Não registre informações confidenciais nesta demonstração.
        </p>
      </div>

      {/* espaço de trabalho */}
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-labelledby="ws-title"
        onClose={() => setWs(null)}
        className="theme-light fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-[#e9ebee] p-0 text-foreground outline-none backdrop:bg-[#161b22]/60"
      >
        {ws && (
          <div ref={scrollRef} className="flex h-full flex-col overflow-y-auto overscroll-contain" data-lenis-prevent>
            <div className="sticky top-0 z-10 border-b border-line bg-[#e9ebee]/95 backdrop-blur">
              <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 pt-4 md:px-10">
                <div className="min-w-0">
                  <p className="v2-mono text-[11px] text-muted">Imersão estratégica · espaço de trabalho</p>
                  <h3 id="ws-title" className="mt-1 truncate text-[clamp(1.4rem,2.6vw,2rem)] font-light tracking-[-0.03em]">
                    {current ? current.name : "Materiais de referência"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="flex h-11 shrink-0 items-center gap-2 rounded-full border border-line-strong px-4 text-sm transition-colors hover:bg-[#161b22] hover:text-white"
                >
                  Fechar <span aria-hidden>✕</span>
                </button>
              </div>
              <div className="scroll-x mx-auto max-w-[1240px] px-5 py-3 md:px-10">
                <div role="tablist" aria-label="Departamentos" className="flex gap-2">
                  {tabs.map((t) => {
                    const on = t.id === ws;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        onClick={() => setWs(t.id)}
                        className={`flex h-10 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm transition-colors ${
                          on ? "border-[#161b22] bg-[#161b22] text-white" : "border-line bg-[#f4f5f6] text-muted hover:text-foreground"
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-6 px-5 py-8 md:px-10">
              {current && (
                <p className="max-w-[72ch] leading-relaxed text-muted">{DEPT_SCOPE[current.id]}</p>
              )}
              <div key={ws} className="v2-panel-in">
                {ws === MATERIALS ? <DataRoom /> : <Discovery fixedDept={ws} />}
              </div>
              <div className="mt-4">
                <SessionToolbar />
              </div>
              <p className="pb-6 text-xs leading-relaxed text-muted">Não registre informações confidenciais nesta demonstração. Para compartilhar o registro, use a exportação.</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
