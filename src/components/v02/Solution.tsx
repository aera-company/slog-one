"use client";

import { useState } from "react";
import { Accent, SectionHead } from "@/components/v02/ui";
import { SYMBOL_PIECES, SYMBOL_VIEWBOX } from "@/content/symbol";

/* ============================================================
   CHAPTER 03 · A SOLUÇÃO
   Um só diagrama: as fontes que a SLOG CLEAN já usa, o núcleo SLOG ONE
   e quem usa a experiência. Selecionar uma fonte acende a ligação e
   explica o papel dela no MVP. Decisão de 08/12: as ferramentas atuais
   seguem como fonte de referência no MVP; banco próprio não é entrega
   inicial confirmada.
   ============================================================ */
type Node = { id: string; name: string; tag?: string; what: string; mvp: string };

const SOURCES: Node[] = [
  { id: "forms", name: "Google Forms", what: "Entrada das propostas comerciais, com código de proposta e campos de serviço, equipe e preço.", mvp: "Continua como entrada. O SLOG ONE lê as respostas e identifica o aceite." },
  { id: "sheets", name: "Google Sheets", what: "Planilha de operações, pipeline, escala, fila operacional e modelo de RDO.", mvp: "Seguem como fonte de referência. O SLOG ONE lê, valida e grava com regras." },
  { id: "script", name: "Apps Script", what: "Automações já criadas pelo time: geração de documentos, alertas e app de propostas.", mvp: "Aproveitado e auditado. Nada é desligado sem substituto validado." },
  { id: "lovable", name: "Painel de alocação", tag: "Lovable", what: "Painel de escala e alocação usado pela operação.", mvp: "Integração a definir depois do acesso ao projeto e ao banco do painel." },
  { id: "docs", name: "Documentos operacionais", what: "Certificados de serviço, relatórios técnicos e modelos da SLOG CLEAN.", mvp: "Modelos preservados. O SLOG ONE prepara minutas para aprovação." },
  { id: "whatsapp", name: "WhatsApp corporativo", tag: "a validar", what: "Canal de convocação dos profissionais, com resposta SIM ou NÃO.", mvp: "Automação depende de canal corporativo e API autorizada. Sem isso, a mensagem sai pronta para envio manual." },
];

const CORE: Node[] = [
  { id: "integracao", name: "Integração", what: "Lê e grava nas fontes atuais, com controle de duplicidade.", mvp: "" },
  { id: "regras", name: "Regras de negócio", what: "Número de proposta e de OS gerado uma vez, fila, validades e prazos.", mvp: "" },
  { id: "ia", name: "Inteligência artificial", what: "Sugere equipes, prepara rascunhos e aponta divergências. Não autoriza atividade de risco.", mvp: "" },
  { id: "rastreabilidade", name: "Rastreabilidade", what: "Proposta, OS, equipe, RDO e documentos ligados por um código estável.", mvp: "" },
  { id: "seguranca", name: "Segurança", what: "Login pela conta da empresa e perfis por função.", mvp: "" },
  { id: "auditoria", name: "Auditoria", what: "Quem alterou o quê, quando e qual era o valor anterior.", mvp: "" },
];

const USERS = ["Comercial", "Coordenação de operações", "Gerência", "Financeiro", "Equipe de campo"];

/* posições no desenho (viewBox 1000 × 560) */
const SY = SOURCES.map((_, i) => 60 + i * 88);
const UY = USERS.map((_, i) => 100 + i * 90);

export function Solution() {
  const [sel, setSel] = useState<string>("sheets");
  const node = [...SOURCES, ...CORE].find((n) => n.id === sel)!;
  const isSource = SOURCES.some((s) => s.id === sel);

  return (
    <section id="solucao" aria-labelledby="solucao-title" className="theme-white bg-background text-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          n="03"
          label="A solução"
          title={
            <span id="solucao-title">
              Uma camada que <Accent>conecta</Accent> o que já existe.
            </span>
          }
          lead="O SLOG ONE trabalha por cima das ferramentas da SLOG CLEAN. Nada é jogado fora: no MVP, elas seguem como fonte de referência, e a arquitetura fica pronta para evoluir."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {/* diagrama */}
          <div className="relative overflow-hidden rounded-[24px] border border-line bg-[#f4f5f6] p-4 md:p-6 lg:col-span-8">
            {/* desktop: desenho com ligações */}
            <div className="relative hidden aspect-[1000/560] md:block">
              <svg viewBox="0 0 1000 560" className="absolute inset-0 h-full w-full" aria-hidden>
                {SOURCES.map((s, i) => {
                  const on = sel === s.id;
                  return (
                    <path
                      key={s.id}
                      d={`M300 ${SY[i]} C 380 ${SY[i]}, 380 280, 430 280`}
                      fill="none"
                      stroke={on ? "#ff6000" : "#c4c9cf"}
                      strokeWidth={on ? 2.4 : 1.2}
                      strokeDasharray={s.id === "whatsapp" || s.id === "lovable" ? "5 6" : undefined}
                      className={on ? "v4-flow" : undefined}
                    />
                  );
                })}
                {USERS.map((u, i) => (
                  <path key={u} d={`M570 280 C 620 280, 620 ${UY[i]}, 700 ${UY[i]}`} fill="none" stroke="#082c9c" strokeOpacity={0.35} strokeWidth={1.2} />
                ))}
              </svg>

              {/* fontes */}
              {SOURCES.map((s, i) => {
                const on = sel === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSel(s.id)}
                    aria-pressed={on}
                    className={`absolute left-0 flex w-[30%] -translate-y-1/2 items-center justify-between gap-2 rounded-full border px-4 py-2.5 text-left text-sm transition-colors ${
                      on ? "border-[#ff6000] bg-white shadow-[0_10px_24px_-16px_rgba(255,96,0,.8)]" : "border-line bg-white/70 hover:border-line-strong hover:bg-white"
                    }`}
                    style={{ top: `${(SY[i] / 560) * 100}%` }}
                  >
                    <span className="truncate">{s.name}</span>
                    {s.tag && <span className="v2-mono shrink-0 text-[10px] text-muted">{s.tag}</span>}
                  </button>
                );
              })}

              {/* núcleo */}
              <div className="absolute left-[43%] top-1/2 flex w-[14%] -translate-y-1/2 flex-col items-center">
                <div className="flex aspect-square w-full flex-col items-center justify-center rounded-full bg-[#082c9c] text-white shadow-[0_30px_60px_-30px_rgba(8,44,156,.9)]">
                  <svg viewBox={SYMBOL_VIEWBOX} aria-hidden className="h-[38%] w-[38%]">
                    <path d={SYMBOL_PIECES.orangeBody} fill="#ff6000" />
                    <path d={SYMBOL_PIECES.orangeArc} fill="#ff6000" />
                    <path d={SYMBOL_PIECES.blueBody} fill="#fff" />
                    <path d={SYMBOL_PIECES.blueArc} fill="#fff" />
                  </svg>
                  <span className="mt-1 text-[clamp(.7rem,1vw,.95rem)] tracking-[-0.01em]">SLOG ONE</span>
                </div>
              </div>

              {/* usuários */}
              {USERS.map((u, i) => (
                <span key={u} className="absolute right-0 flex w-[28%] -translate-y-1/2 items-center gap-2 rounded-full bg-[#082c9c]/[0.07] px-4 py-2.5 text-sm text-[#082c9c]" style={{ top: `${(UY[i] / 560) * 100}%` }}>
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#082c9c]" />
                  {u}
                </span>
              ))}

              <span className="v2-mono absolute left-0 top-0 text-[10px] text-muted">Fontes atuais</span>
              <span className="v2-mono absolute left-[43%] top-0 w-[14%] text-center text-[10px] text-muted">Núcleo</span>
              <span className="v2-mono absolute right-0 top-0 w-[28%] text-[10px] text-muted">Experiência por perfil</span>
            </div>

            {/* celular: lista */}
            <div className="flex flex-col gap-2 md:hidden">
              <p className="v2-mono text-[10px] text-muted">Fontes atuais</p>
              {SOURCES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSel(s.id)}
                  aria-pressed={sel === s.id}
                  className={`flex min-h-11 items-center justify-between rounded-full border px-4 text-left text-sm ${sel === s.id ? "border-[#ff6000] bg-white" : "border-line bg-white/70"}`}
                >
                  {s.name}
                  {s.tag && <span className="v2-mono text-[10px] text-muted">{s.tag}</span>}
                </button>
              ))}
              <div className="my-2 flex items-center justify-center gap-3 rounded-full bg-[#082c9c] py-3 text-white">↓ SLOG ONE ↓</div>
              <p className="text-sm text-muted">{USERS.join(" · ")}</p>
            </div>

            <p className="v2-mono mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-muted">
              <span className="flex items-center gap-2">
                <span className="inline-block h-px w-5 bg-[#8a929c]" /> ligação prevista no MVP
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-block w-5 border-t border-dashed border-[#8a929c]" /> depende de acesso ou viabilidade técnica
              </span>
            </p>
          </div>

          {/* painel de leitura */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div key={sel} className="v2-panel-in rounded-[24px] bg-[#161b22] p-6 text-white md:p-7">
              <p className="v2-mono text-[11px] text-white/55">{isSource ? "Fonte atual" : "Núcleo SLOG ONE"}</p>
              <p className="mt-2 text-2xl font-light tracking-[-0.02em]">{node.name}</p>
              <p className="mt-3 leading-relaxed text-white/75">{node.what}</p>
              {node.mvp && (
                <p className="mt-5 border-l-2 border-[#ff6000] pl-3 text-sm leading-relaxed text-white/85">
                  <span className="v2-mono block text-[10px] text-white/50">No MVP</span>
                  {node.mvp}
                </p>
              )}
            </div>
            <div className="rounded-[24px] border border-line p-5">
              <p className="v2-mono text-[11px] text-muted">O núcleo</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CORE.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSel(c.id)}
                    aria-pressed={sel === c.id}
                    className={`min-h-10 rounded-full border px-3.5 text-sm transition-colors ${sel === c.id ? "border-[#082c9c] bg-[#082c9c] text-white" : "border-line hover:border-line-strong"}`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 max-w-[80ch] text-sm leading-relaxed text-muted">
          Migração completa para banco de dados próprio não faz parte da entrega inicial. Integrações externas dependem de acesso e viabilidade técnica, avaliados na auditoria das ferramentas.
        </p>
      </div>
    </section>
  );
}
