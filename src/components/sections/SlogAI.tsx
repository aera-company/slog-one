"use client";

import { useMemo, useRef, useState } from "react";
import { Chapter } from "@/components/ui/Chapter";
import { Btn, SimBadge, Tag } from "@/components/ui/primitives";
import { ProposalGenerator } from "@/components/demo/ProposalGenerator";
import { ASSETS, CONSUMABLES, DEMO_TODAY, OPERATIONS, PROFESSIONALS, QUALIFICATIONS, ROLES } from "@/data/demo";
import { EMERGENCY_CONTEXT, EMERGENCY_DEMAND } from "@/data/scenario";
import { daysBetween, evaluate, expiringQualifications, formatShortDate, matchTeam, suggestSelection } from "@/lib/teamMatch";
import { brl2, dateBR } from "@/lib/format";
import type { Professional } from "@/lib/types";

/* ============================================================
   11 · SLOG AI · cenário guiado de demanda emergencial
   Interação roteirizada e rotulada como simulação. As respostas são
   calculadas a partir do dataset fictício; não há modelo de IA, envio
   de mensagem, mobilização ou aprovação reais.
   ============================================================ */

type Msg = { from: "gestor" | "slog"; text: string };

const STEPS = [
  "Demanda recebida",
  "Consulta de equipe",
  "Confirmação simulada",
  "Rascunho de proposta",
  "Operação criada",
  "Revisão comercial",
] as const;

const DECLINER_INDEX = 4; // um ajudante recusa na simulação

export function SlogAI() {
  const [step, setStep] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "gestor", text: `Chegou um pedido agora: ${EMERGENCY_CONTEXT.request}` },
    { from: "slog", text: "Registrei a demanda. Posso consultar quem atende função, qualificações e descanso para esse período?" },
  ]);
  const [responses, setResponses] = useState<Record<string, "aguardando" | "confirmou" | "recusou">>({});
  const [backupIncluded, setBackupIncluded] = useState(false);
  const [draft, setDraft] = useState<{ total: number; version: number } | null>(null);
  const logRef = useRef<HTMLOListElement | null>(null);

  const matches = useMemo(() => matchTeam(PROFESSIONALS, EMERGENCY_DEMAND), []);
  const suggested = useMemo(() => suggestSelection(matches), [matches]);
  const byId = useMemo(() => new Map(PROFESSIONALS.map((p) => [p.id, p])), []);
  const decliner = suggested[DECLINER_INDEX];

  // Profissional em folga que retorna antes do embarque e atende os requisitos.
  const backup: Professional | undefined = useMemo(() => {
    const req = EMERGENCY_DEMAND.requirements.find((r) => r.role === "ajudante")!;
    return PROFESSIONALS.find(
      (p) => p.status === "folga" && p.role === "ajudante" && evaluate({ ...p, status: "disponivel" }, req, EMERGENCY_DEMAND).eligible,
    );
  }, []);

  const say = (...m: Msg[]) => {
    setMsgs((x) => [...x, ...m]);
    // rola só o painel da conversa, nunca a página
    requestAnimationFrame(() => {
      const el = logRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  };

  const confirmedCount = Object.values(responses).filter((r) => r === "confirmou").length + (backupIncluded ? 1 : 0);
  const needed = EMERGENCY_DEMAND.requirements.reduce((a, r) => a + r.count, 0);

  const goConsult = () => {
    const lines = matches.map((m) => `${ROLES[m.requirement.role]}: ${m.ranked.length} elegível(is) para ${m.requirement.count}`);
    const excluded = matches.flatMap((m) => m.excluded).length;
    say(
      { from: "gestor", text: "Quem está disponível e habilitado?" },
      {
        from: "slog",
        text: `${lines.join(". ")}. ${excluded} disponíveis ficaram fora por qualificação vencida ou ausente. Sugeri ${suggested.length} nomes, priorizando descanso e diferenciais. Ninguém está confirmado ainda.`,
      },
    );
    setStep(1);
  };

  const goRequest = () => {
    const r: Record<string, "aguardando"> = {};
    suggested.forEach((id) => (r[id] = "aguardando"));
    setResponses(r);
    say(
      { from: "gestor", text: "Pede confirmação para os sugeridos." },
      { from: "slog", text: "Simulação: pedidos de confirmação registrados. Em produção, a mensagem sairia pelo canal oficial aprovado, com consentimento." },
    );
    setStep(2);
  };

  const simulateAnswers = () => {
    const r: Record<string, "confirmou" | "recusou"> = {};
    suggested.forEach((id) => (r[id] = id === decliner ? "recusou" : "confirmou"));
    setResponses(r);
    const d = byId.get(decliner);
    say({
      from: "slog",
      text: `${suggested.length - 1} confirmaram. ${d?.name ?? "Um ajudante"} recusou. Não há outro ajudante disponível elegível. ${
        backup ? `${backup.name} retorna de folga antes do embarque e atende os requisitos. Vale consultar com o RH.` : ""
      }`,
    });
  };

  const goProposal = () => {
    say({ from: "gestor", text: "Monta a proposta em diária, 7 dias, com essa equipe." });
    setStep(3);
  };

  const onDraft = (s: { total: number; version: number }) => {
    setDraft(s);
    say({ from: "slog", text: `Rascunho v${s.version} pronto: ${brl2(s.total)} pela tabela do Cliente Demo A. Precisa da revisão do comercial antes de qualquer envio.` });
  };

  const goOperation = () => {
    say(
      { from: "gestor", text: "Abre a operação." },
      { from: "slog", text: "Operação DEMO-0049 criada como rascunho. Ela só avança com aceite do cliente, PT e APR revisadas e liberação da mobilização." },
    );
    setStep(4);
  };

  const goReview = () => {
    say({ from: "slog", text: "Deixei a lista do que ainda precisa ser confirmado por pessoas responsáveis." });
    setStep(5);
  };

  const reset = () => {
    setStep(0);
    setResponses({});
    setBackupIncluded(false);
    setDraft(null);
    setMsgs([
      { from: "gestor", text: `Chegou um pedido agora: ${EMERGENCY_CONTEXT.request}` },
      { from: "slog", text: "Registrei a demanda. Posso consultar quem atende função, qualificações e descanso para esse período?" },
    ]);
  };

  /* perguntas livres (respostas calculadas, roteirizadas) */
  const ask = (q: string) => {
    let a = "";
    if (q.startsWith("Quanto Tyvek")) {
      const t = CONSUMABLES[0];
      a = `${t.item}: ${t.monthly["2026-11"]} ${t.unit} em novembro e ${t.monthly["2026-10"]} em outubro. Estoque atual ${t.stock}, abaixo do mínimo de ${t.minimum}. Sugestão: abrir requisição de compra.`;
    } else if (q.startsWith("Quais treinamentos")) {
      const al = expiringQualifications(PROFESSIONALS, DEMO_TODAY, 60);
      const exp = al.filter((x) => x.daysLeft < 0);
      a = `${al.length} qualificações vencidas ou vencendo em 60 dias, ${exp.length} já vencidas. Próximas: ${al
        .filter((x) => x.daysLeft >= 0)
        .slice(0, 3)
        .map((x) => `${x.pro.name} · ${QUALIFICATIONS[x.code].split(" ·")[0]} em ${formatShortDate(x.expires)}`)
        .join("; ")}.`;
    } else if (q.startsWith("Como está o hidrojato")) {
      const h = ASSETS[0];
      a = `${h.tag}: ${h.hours} h de uso, ${h.operations} operações, hoje em ${h.location}. Preventiva prevista para ${dateBR(h.nextMaintenance)}, em ${daysBetween(DEMO_TODAY, h.nextMaintenance)} dias.`;
    } else {
      const ex = OPERATIONS.filter((o) => o.status === "execucao");
      a = `${ex.length} operações em execução: ${ex.map((o) => `${o.id} (${o.unit}, dia ${o.day}/${o.totalDays})`).join("; ")}.`;
    }
    say({ from: "gestor", text: q }, { from: "slog", text: a });
  };

  return (
    <Chapter
      id="cenario"
      theme="white"
      title="Do pedido à proposta, sem uma ligação."
      lead="Percorra o caminho: consultar a equipe, pedir confirmação, montar a proposta e abrir a operação. O que precisa de decisão humana continua com gente."
      aside={<SimBadge className="self-start">Simulação roteirizada · não é IA real</SimBadge>}
    >
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6" aria-label="Etapas do cenário">
        {STEPS.map((s, i) => (
          <li
            key={s}
            aria-current={i === step ? "step" : undefined}
            className={`rounded-md border px-3 py-2 text-sm ${
              i === step ? "border-slog-blue bg-slog-blue text-white" : i < step ? "border-line-strong text-foreground" : "border-line text-muted"
            }`}
          >
            <span className="label-mono block text-[10px] opacity-80">0{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* palco da etapa */}
        <div className="theme-light rounded-xl border border-line bg-industrial-white p-5 text-ink md:p-6 lg:col-span-7">
          {step === 0 && (
            <div className="flex flex-col gap-4">
              <span className="label-mono text-muted">{EMERGENCY_CONTEXT.receivedAt}</span>
              <h3 className="text-2xl font-semibold tracking-tight">{EMERGENCY_CONTEXT.client} · {EMERGENCY_CONTEXT.unit}</h3>
              <p className="leading-relaxed">{EMERGENCY_CONTEXT.request}</p>
              <ul className="grid gap-2 text-sm sm:grid-cols-2">
                {EMERGENCY_DEMAND.requirements.map((r) => (
                  <li key={r.role} className="rounded-md border border-line bg-white p-3">
                    <strong>{r.count} × {ROLES[r.role]}</strong>
                    <span className="block text-xs text-muted">{r.quals.join(" · ")}</span>
                  </li>
                ))}
              </ul>
              <Btn variant="primary" onClick={goConsult} className="self-start">
                Consultar equipe
              </Btn>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-semibold tracking-tight">Sugestão de equipe</h3>
              <ul className="flex flex-col gap-2">
                {suggested.map((id) => {
                  const p = byId.get(id)!;
                  return (
                    <li key={id} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm">
                      <span>
                        <strong>{p.name}</strong> <span className="text-muted">· {ROLES[p.role]}</span>
                      </span>
                      <Tag tone="accent">Elegível · não confirmado</Tag>
                    </li>
                  );
                })}
              </ul>
              <Btn variant="primary" onClick={goRequest} className="self-start">
                Pedir confirmação (simulação)
              </Btn>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-semibold tracking-tight">Confirmações</h3>
              <ul className="flex flex-col gap-2">
                {suggested.map((id) => {
                  const p = byId.get(id)!;
                  const r = responses[id];
                  return (
                    <li key={id} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm">
                      <span>
                        <strong>{p.name}</strong> <span className="text-muted">· {ROLES[p.role]}</span>
                      </span>
                      <Tag tone={r === "confirmou" ? "ok" : r === "recusou" ? "alert" : "neutral"}>
                        {r === "confirmou" ? "Confirmou" : r === "recusou" ? "Recusou" : "Aguardando"}
                      </Tag>
                    </li>
                  );
                })}
                {backupIncluded && backup && (
                  <li className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm">
                    <span>
                      <strong>{backup.name}</strong> <span className="text-muted">· {ROLES[backup.role]} · retorno de folga</span>
                    </span>
                    <Tag tone="ok">Confirmou (após RH)</Tag>
                  </li>
                )}
              </ul>
              <p className="text-sm" aria-live="polite">
                {confirmedCount} de {needed} confirmados.
              </p>
              <div className="flex flex-wrap gap-2">
                {Object.values(responses).every((r) => r === "aguardando") && (
                  <Btn variant="primary" onClick={simulateAnswers}>
                    Simular respostas
                  </Btn>
                )}
                {responses[decliner] === "recusou" && backup && !backupIncluded && (
                  <Btn variant="primary" onClick={() => {
                    setBackupIncluded(true);
                    say({ from: "gestor", text: `RH liberou ${backup.name}. Inclui na equipe.` }, { from: "slog", text: `Equipe completa: ${needed} de ${needed}. Liberação final da mobilização continua com o responsável.` });
                  }}>
                    Incluir {backup.name.split(" ")[0]} (liberado pelo RH)
                  </Btn>
                )}
                {confirmedCount >= needed && (
                  <Btn variant="primary" onClick={goProposal}>
                    Seguir para a proposta
                  </Btn>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-semibold tracking-tight">Rascunho de proposta</h3>
              <ProposalGenerator
                idPrefix="ai-pg"
                compact
                onDraft={onDraft}
                preset={{
                  clientId: "demo-a",
                  service: "Limpeza de tanque",
                  setting: "offshore",
                  modality: "diaria",
                  days: 7,
                  crew: { supervisor: 1, tecnico_seguranca: 1, ajudante: 3, resgatista: 1 },
                  includeReport: true,
                }}
              />
              <Btn variant="primary" disabled={!draft} onClick={goOperation} className="self-start">
                {draft ? "Criar operação" : "Gere o rascunho para continuar"}
              </Btn>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-4">
              <span className="label-mono text-muted">Nova operação · rascunho</span>
              <h3 className="text-2xl font-semibold tracking-tight">DEMO-0049 · {EMERGENCY_CONTEXT.unit}</h3>
              <dl className="grid gap-3 text-sm sm:grid-cols-3">
                <div>
                  <dt className="label-mono text-muted">Embarque</dt>
                  <dd>{dateBR(EMERGENCY_DEMAND.start)} · 06:00</dd>
                </div>
                <div>
                  <dt className="label-mono text-muted">Equipe</dt>
                  <dd>{needed} confirmados</dd>
                </div>
                <div>
                  <dt className="label-mono text-muted">Proposta</dt>
                  <dd>{draft ? `v${draft.version} · ${brl2(draft.total)}` : "pendente"}</dd>
                </div>
              </dl>
              <ul className="flex flex-col gap-2 text-sm">
                {[
                  ["Aceite do cliente e PO", "Aguardando"],
                  ["PT, APR e procedimento revisados por QHSE", "Pendente"],
                  ["Liberação da mobilização", "Pendente"],
                  ["Logística de embarque", "A confirmar"],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-center justify-between gap-2 border-b border-line pb-2">
                    <span>{k}</span>
                    <Tag tone="warn">{v}</Tag>
                  </li>
                ))}
              </ul>
              <Btn variant="primary" onClick={goReview} className="self-start">
                Ir para revisão comercial
              </Btn>
            </div>
          )}

          {step === 5 && (
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-semibold tracking-tight">O que o assistente não decide</h3>
              <ul className="flex flex-col gap-2 text-sm">
                {[
                  "Preço final, condições de urgência e validade: comercial.",
                  "Elegibilidade final, aptidão e descanso: RH e QHSE.",
                  "Emissão de PT e liberação de atividade crítica: profissional responsável.",
                  "Envio da proposta e comunicação com o cliente: comercial, pelo canal oficial.",
                  "Tudo registrado com autor, horário e versão para auditoria.",
                ].map((t) => (
                  <li key={t} className="flex gap-2 border-b border-line pb-2">
                    <span aria-hidden className="text-slog-orange">■</span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted">
                Do pedido ao rascunho revisável em poucos cliques. O ganho é tempo de quem decide, não a substituição da decisão.
              </p>
              <Btn onClick={reset} className="self-start">
                Recomeçar cenário
              </Btn>
            </div>
          )}
        </div>

        {/* assistente */}
        <aside className="flex flex-col rounded-xl bg-slog-blue text-white lg:col-span-5" aria-label="Conversa simulada com SLOG AI">
          <div className="flex items-center justify-between border-b border-white/20 px-4 py-3">
            <span className="text-sm font-semibold">SLOG AI</span>
            <span className="label-mono text-white/70">Simulação</span>
          </div>
          <ol ref={logRef} className="flex max-h-[460px] min-h-[300px] flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
            {msgs.map((m, i) => (
              <li
                key={i}
                className={`max-w-[92%] rounded-lg px-3 py-2 text-sm leading-relaxed ${
                  m.from === "gestor" ? "self-end bg-white text-ink" : "self-start border border-white/25 text-white"
                }`}
              >
                <span className="label-mono mb-0.5 block text-[10px] opacity-70">{m.from === "gestor" ? "Gestor" : "SLOG AI"}</span>
                {m.text}
              </li>
            ))}
          </ol>
          <div className="border-t border-white/20 p-4">
            <span className="label-mono text-white/70">Perguntas de exemplo</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                "Quanto Tyvek usamos em novembro?",
                "Quais treinamentos vencem em 60 dias?",
                "Como está o hidrojato DEMO-HJ-001?",
                "O que está em execução agora?",
              ].map((q) => (
                <button key={q} type="button" onClick={() => ask(q)} className="min-h-10 rounded-full border border-white/35 px-3 text-left text-sm text-white hover:bg-white/10">
                  {q}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-white/70">
              Voz e perguntas livres são fase futura (P3). Nenhum dado é enviado a serviço externo.
            </p>
          </div>
        </aside>
      </div>
    </Chapter>
  );
}
