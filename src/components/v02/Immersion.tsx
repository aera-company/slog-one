"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SessionToolbar } from "@/components/meeting/SessionToolbar";
import { Discovery } from "@/components/sections/Discovery";
import { DataRoom } from "@/components/sections/DataRoom";
import { DEPARTMENTS, DISCOVERY_QUESTIONS } from "@/data/discovery";
import { useMeetingSession } from "@/lib/useMeetingSession";
import { dataroomProgress, discoveryProgress } from "@/lib/session";

/* ============================================================
   PROJECT DISCOVERY (área secundária, Executive Edition)
   O discovery saiu da página principal e virou um espaço de trabalho em
   tela cheia, aberto por um acesso discreto. Perguntas, materiais,
   respostas, observações, persistência local e exportação são os mesmos
   de antes (mesma chave de sessão): nada registrado se perde.
   ============================================================ */
export const DISCOVERY_EVENT = "slog:open-discovery";
export const openDiscovery = () => window.dispatchEvent(new Event(DISCOVERY_EVENT));

const OVERVIEW = "visao";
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
  operacoes: "Ordem de serviço, RDO, evidências, serviços adicionais e encerramento.",
  pessoas: "Escala, fila operacional, qualificações e liberação de mobilização.",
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
      <circle cx="22" cy="22" r={r} fill="none" stroke="#ff6000" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} style={{ transition: "stroke-dashoffset .5s ease" }} />
    </svg>
  );
}

export function DiscoveryDrawer() {
  const { session } = useMeetingSession();
  const [ws, setWs] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const d = discoveryProgress(session);
  const r = dataroomProgress(session);

  useEffect(() => {
    const on = () => setWs(OVERVIEW);
    window.addEventListener(DISCOVERY_EVENT, on);
    // link direto (#discovery, ou o antigo #imersao) abre a área ao carregar
    const t = window.location.hash === "#discovery" || window.location.hash === "#imersao" ? window.setTimeout(on, 0) : 0;
    return () => {
      window.removeEventListener(DISCOVERY_EVENT, on);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (ws && !el.open) el.showModal();
    if (ws) scrollRef.current?.scrollTo({ top: 0 });
  }, [ws]);

  const tabs = [{ id: OVERVIEW, label: "Visão geral" }, ...DEPARTMENTS.map((x) => ({ id: x.id, label: x.name })), { id: MATERIALS, label: "Materiais" }];
  const current = DEPARTMENTS.find((x) => x.id === ws);

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-labelledby="ws-title"
      onClose={() => setWs(null)}
      className="v2 theme-light fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-[#e9ebee] p-0 text-foreground outline-none backdrop:bg-[#161b22]/60"
    >
      {ws && (
        <div ref={scrollRef} className="flex h-full flex-col overflow-y-auto overscroll-contain" data-lenis-prevent>
          <div className="sticky top-0 z-10 border-b border-line bg-[#e9ebee]/95 backdrop-blur">
            <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 pt-4 md:px-10">
              <div className="min-w-0">
                <p className="v2-mono text-[11px] text-muted">Project Discovery · registro local</p>
                <h3 id="ws-title" className="mt-1 truncate text-[clamp(1.4rem,2.6vw,2rem)] font-light tracking-[-0.03em]">
                  {ws === OVERVIEW ? "Project Discovery" : current ? current.name : "Materiais de referência"}
                </h3>
              </div>
              <button type="button" onClick={() => dialogRef.current?.close()} className="flex h-11 shrink-0 items-center gap-2 rounded-full border border-line-strong px-4 text-sm transition-colors hover:bg-[#161b22] hover:text-white">
                Fechar <span aria-hidden>✕</span>
              </button>
            </div>
            <div className="scroll-x mx-auto max-w-[1240px] px-5 py-3 md:px-10">
              <div role="tablist" aria-label="Áreas do discovery" className="flex gap-2">
                {tabs.map((t) => {
                  const on = t.id === ws;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setWs(t.id)}
                      className={`flex h-10 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm transition-colors ${on ? "border-[#161b22] bg-[#161b22] text-white" : "border-line bg-[#f4f5f6] text-muted hover:text-foreground"}`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-6 px-5 py-8 md:px-10">
            {ws === OVERVIEW ? (
              <div className="v2-panel-in flex flex-col gap-6">
                <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
                  <p className="max-w-[60ch] leading-relaxed text-muted lg:col-span-7">
                    Perguntas por área, respostas, observações e materiais de referência. O estado inicial reflete a reunião de 08/12 e o mapeamento funcional do Anderson; o que não foi confirmado segue como a validar.
                  </p>
                  <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-line bg-line lg:col-span-5" aria-live="polite">
                    <div className="bg-[#f4f5f6] p-5">
                      <dt className="v2-mono text-[11px] text-muted">Tópicos confirmados</dt>
                      <dd className="mt-2 text-[36px] font-light leading-none tracking-[-0.04em] tabular-nums">
                        {d.done}
                        <span className="text-lg text-muted"> / {d.total}</span>
                      </dd>
                    </div>
                    <div className="bg-[#f4f5f6] p-5">
                      <dt className="v2-mono text-[11px] text-muted">Materiais recebidos</dt>
                      <dd className="mt-2 text-[36px] font-light leading-none tracking-[-0.04em] tabular-nums">
                        {r.done}
                        <span className="text-lg text-muted"> / {r.total}</span>
                      </dd>
                    </div>
                  </dl>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label="Situação dos itens">
                  {[
                    ["Confirmado", d.byStatus.validado ?? 0, "bg-[#0f7a4a]"],
                    ["Informado pela equipe", d.byStatus.em_discussao ?? 0, "bg-[#082c9c]"],
                    ["A validar", d.byStatus.pendente ?? 0, "bg-[#c4c9cf]"],
                    ["Material pendente", (r.byStatus.a_solicitar ?? 0) + (r.byStatus.solicitado ?? 0), "bg-[#ff6000]"],
                  ].map(([label, n, dot]) => (
                    <li key={label as string} className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm">
                      <span aria-hidden className={`h-2 w-2 rounded-full ${dot}`} />
                      {label}
                      <span className="v2-mono text-[11px] tabular-nums text-muted">{n as number}</span>
                    </li>
                  ))}
                </ul>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {DEPARTMENTS.map((dep, i) => {
                    const ids = DISCOVERY_QUESTIONS.filter((q) => q.dept === dep.id).map((q) => q.id);
                    const p = discoveryProgress(session, ids);
                    return (
                      <li key={dep.id}>
                        <button type="button" onClick={() => setWs(dep.id)} className="group flex h-full min-h-[200px] w-full flex-col rounded-[20px] bg-white p-5 text-left transition-[translate,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-28px_rgba(7,20,38,.6)]">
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
                          <span className="v2-mono mt-5 text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                          <span className="mt-1 text-lg leading-tight tracking-[-0.02em]">{dep.name}</span>
                          <span className="mt-2 text-sm leading-relaxed text-muted">{DEPT_SCOPE[dep.id]}</span>
                        </button>
                      </li>
                    );
                  })}
                  <li>
                    <button type="button" onClick={() => setWs(MATERIALS)} className="flex h-full min-h-[200px] w-full flex-col rounded-[20px] bg-[#071426] p-5 text-left text-[#f4f5f6]">
                      <span className="flex items-start justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                          <Icon name="documentos" size={20} />
                        </span>
                        <span className="v2-mono text-[11px] tabular-nums text-white/60">
                          {r.done}/{r.total}
                        </span>
                      </span>
                      <span className="v2-mono mt-5 text-[11px] text-white/60">Apoio</span>
                      <span className="mt-1 text-lg leading-tight tracking-[-0.02em]">Materiais de referência</span>
                      <span className="mt-2 text-sm leading-relaxed text-white/70">Checklist de documentos, modelos e acessos.</span>
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                {current && <p className="max-w-[72ch] leading-relaxed text-muted">{DEPT_SCOPE[current.id]}</p>}
                <div key={ws} className="v2-panel-in">{ws === MATERIALS ? <DataRoom /> : <Discovery fixedDept={ws} />}</div>
              </>
            )}
            <div className="mt-4">
              <SessionToolbar />
            </div>
            <p className="pb-6 text-xs leading-relaxed text-muted">Os registros ficam apenas neste navegador e não são sincronizados. Não registre informações confidenciais. Para compartilhar, use a exportação.</p>
          </div>
        </div>
      )}
    </dialog>
  );
}
