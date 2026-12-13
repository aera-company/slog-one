"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Accent, SectionHead } from "@/components/v02/ui";
import { Btn, Tag } from "@/components/ui/primitives";
import { PROFESSIONALS, ROLES } from "@/data/demo";
import { EMERGENCY_DEMAND } from "@/data/scenario";
import { HERO_FILM } from "@/content/heroFilm";
import { evaluate, matchTeam, suggestSelection } from "@/lib/teamMatch";
import { dateBR } from "@/lib/format";
import type { Professional } from "@/lib/types";

/* ============================================================
   04 · SIMULAÇÃO · SÁBADO À NOITE (V4)
   Fluxo real do time (08/12): proposta aceita → OS com número único →
   fila operacional por ciclos → convocação por WhatsApp (SIM / NÃO) →
   liberação. O assistente aparece como registro rastreável. Dados de
   demonstração: nada é enviado, mobilizado ou aprovado.
   ============================================================ */
type Entry = { text: string; source: string };

const STEPS = ["Proposta aceita", "Abertura da OS", "Fila operacional", "Convocação", "Liberação"] as const;

const DEMAND = {
  proposal: "PROP-20261212-0071",
  os: "0071/2026",
  client: "Cliente Demo A",
  unit: "FPSO Demo Alfa",
  text: "Sábado, 19:40. Equipe para limpeza de tanque em espaço confinado, embarque domingo às 06:00, estimativa de sete dias.",
};

const DECLINER_INDEX = 4; // um profissional responde NÃO na simulação
const FIRST: Entry = { text: `Proposta ${DEMAND.proposal} marcada como aceita. Requisitos: 1 supervisor, 1 técnico de segurança, 3 ajudantes e 1 resgatista.`, source: "Forms de proposta" };

/* Indicadores fictícios da fila: quem trabalhou menos no ciclo vem primeiro. */
const CYCLE_WORKED = [6, 9, 11, 13, 14, 16];
function queueStats(index: number) {
  const worked = CYCLE_WORKED[index % CYCLE_WORKED.length];
  return { worked, restLeft: Math.max(0, 6 - Math.round(worked / 3)), offDays: Math.max(2, 12 - worked) };
}

const OS_ENTRY: Entry = { text: `OS ${DEMAND.os} gerada e ligada à proposta ${DEMAND.proposal}. O número é reservado uma única vez: se outro pedido chegar no mesmo minuto, recebe o seguinte.`, source: "Planilha de operações" };

/** embedded: só o fluxo, sem cabeçalho de seção (usado na jornada). startAt: etapa inicial. */
export function Simulation({ embedded = false, startAt = 0 }: { embedded?: boolean; startAt?: number } = {}) {
  const initialLog = startAt >= 1 ? [FIRST, OS_ENTRY] : [FIRST];
  const [step, setStep] = useState(startAt);
  const [log, setLog] = useState<Entry[]>(initialLog);
  const [responses, setResponses] = useState<Record<string, "aguardando" | "sim" | "nao">>({});
  const [backupIncluded, setBackupIncluded] = useState(false);
  const logRef = useRef<HTMLOListElement | null>(null);

  const matches = useMemo(() => matchTeam(PROFESSIONALS, EMERGENCY_DEMAND), []);
  const suggested = useMemo(() => suggestSelection(matches), [matches]);
  const byId = useMemo(() => new Map(PROFESSIONALS.map((p) => [p.id, p])), []);
  const decliner = suggested[DECLINER_INDEX];
  const needed = EMERGENCY_DEMAND.requirements.reduce((a, r) => a + r.count, 0);
  const embark = `${dateBR(EMERGENCY_DEMAND.start).slice(0, 5)}, às 06h`;

  // profissional em folga que retorna antes do embarque e atende aos requisitos
  const backup: Professional | undefined = useMemo(() => {
    const req = EMERGENCY_DEMAND.requirements.find((r) => r.role === "ajudante")!;
    return PROFESSIONALS.find((p) => p.status === "folga" && p.role === "ajudante" && evaluate({ ...p, status: "disponivel" }, req, EMERGENCY_DEMAND).eligible);
  }, []);

  const add = (...e: Entry[]) => {
    setLog((x) => [...x, ...e]);
    requestAnimationFrame(() => {
      const el = logRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  };

  const confirmed = Object.values(responses).filter((r) => r === "sim").length + (backupIncluded ? 1 : 0);
  const waiting = Object.values(responses).length > 0 && Object.values(responses).every((r) => r === "aguardando");

  const openOs = () => {
    add(OS_ENTRY);
    setStep(1);
  };
  const consult = () => {
    const excluded = matches.flatMap((m) => m.excluded).length;
    add({
      text: `Fila consultada: ${suggested.length} profissionais elegíveis, ordenados por dias trabalhados no ciclo e folgas restantes. ${excluded} disponíveis ficaram de fora por certificado vencido ou ausente.`,
      source: "Escala, fila operacional e validades",
    });
    setStep(2);
  };
  const convoke = () => {
    const r: Record<string, "aguardando"> = {};
    suggested.forEach((id) => (r[id] = "aguardando"));
    setResponses(r);
    add({ text: `Convocação preparada para ${suggested.length} pessoas. Em produção, a mensagem sai pelo WhatsApp da SLOG CLEAN e a resposta volta para a escala.`, source: "Simulação" });
    setStep(3);
  };
  const answers = () => {
    const r: Record<string, "sim" | "nao"> = {};
    suggested.forEach((id) => (r[id] = id === decliner ? "nao" : "sim"));
    setResponses(r);
    add({
      text: `${suggested.length - 1} responderam SIM. ${byId.get(decliner)?.name ?? "Um profissional"} respondeu NÃO.${backup ? ` Próximo da fila: ${backup.name}, com retorno de folga antes do embarque.` : ""}`,
      source: "Respostas do WhatsApp",
    });
  };
  const include = () => {
    setBackupIncluded(true);
    add({ text: `${backup?.name ?? "Substituto"} respondeu SIM. Equipe completa: ${needed} de ${needed}. Escala atualizada para o período.`, source: "Respostas do WhatsApp" });
  };
  const release = () => {
    add({ text: "Mobilização pronta para liberação. Pendências: documentação de segurança revisada e logística de embarque.", source: "Operações" });
    setStep(4);
  };
  const reset = () => {
    setStep(startAt);
    setResponses({});
    setBackupIncluded(false);
    setLog(initialLog);
  };

  const shot = HERO_FILM.shots[1];

  const flow = (
    <>
        {/* trilho de etapas */}
        <ol className={`${embedded ? "" : "mt-12 "}grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 lg:grid-cols-5`} aria-label="Etapas da simulação">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined} className="flex flex-col gap-2">
              <span className="relative block h-px w-full bg-line-strong">
                <span className="absolute inset-0 origin-left bg-[#082c9c] transition-transform duration-500" style={{ transform: `scaleX(${i <= step ? 1 : 0})` }} />
                <span className={`absolute -top-[4px] left-0 h-[9px] w-[9px] rounded-full border ${i === step ? "border-[#ff6000] bg-[#ff6000]" : i < step ? "border-[#082c9c] bg-[#082c9c]" : "border-line-strong bg-background"}`} />
              </span>
              <span className={`pt-2 text-sm leading-tight ${i === step ? "font-medium" : "text-muted"}`}>
                <span className="v2-mono mr-2 text-[11px]">0{i + 1}</span>
                {s}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          {/* tela da etapa */}
          <div className="theme-light rounded-[20px] border border-line bg-[#e9ebee] p-5 shadow-[0_24px_50px_-36px_rgba(7,20,38,.5)] md:p-7 lg:col-span-7">
            {step === 0 && (
              <div className="flex flex-col gap-5">
                <div>
                  <p className="v2-mono text-xs text-muted">{DEMAND.proposal} · aceita</p>
                  <h3 className="mt-1 text-[28px] font-light tracking-[-0.025em]">
                    {DEMAND.client} · {DEMAND.unit}
                  </h3>
                </div>
                <ul className="grid gap-2 text-sm sm:grid-cols-2">
                  {EMERGENCY_DEMAND.requirements.map((r) => (
                    <li key={r.role} className="rounded-[14px] border border-line bg-surface p-4">
                      <strong className="font-medium">
                        {r.count} × {ROLES[r.role]}
                      </strong>
                      <span className="v2-mono mt-1 block text-[11px] text-muted">{r.quals.join(" · ")}</span>
                    </li>
                  ))}
                </ul>
                <Btn variant="primary" onClick={openOs} className="self-start">
                  Abrir OS
                </Btn>
              </div>
            )}

            {step === 1 && (
              <div className="flex flex-col gap-5">
                <div>
                  <p className="v2-mono text-xs text-muted">Ordem de serviço</p>
                  <h3 className="mt-1 text-[28px] font-light tracking-[-0.025em]">OS {DEMAND.os}</h3>
                </div>
                <dl className="grid gap-3 text-sm sm:grid-cols-3">
                  <Field k="Proposta" v={DEMAND.proposal} />
                  <Field k="Cliente" v={DEMAND.client} />
                  <Field k="Embarcação" v={DEMAND.unit} />
                </dl>
                <List>
                  {[
                    ["Número gerado uma única vez, sem duplicar", "Garantido"],
                    ["Cliente e embarcação escolhidos do cadastro", "Garantido"],
                    ["Datas conferidas (término depois do início)", "Garantido"],
                  ].map(([a, b]) => (
                    <Row key={a} name={a} tag={<Tag tone="ok">{b}</Tag>} />
                  ))}
                </List>
                <Btn variant="primary" onClick={consult} className="self-start">
                  Consultar a fila
                </Btn>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-5">
                <h3 className="text-[28px] font-light tracking-[-0.025em]">Fila operacional</h3>
                <List>
                  {suggested.map((id, i) => {
                    const p = byId.get(id)!;
                    const q = queueStats(i);
                    return <Row key={id} name={p.name} role={`${ROLES[p.role]} · ${q.worked} dias no ciclo · ${q.offDays} dias fora`} tag={<Tag>Elegível · não convocado</Tag>} />;
                  })}
                </List>
                <p className="text-sm leading-relaxed text-muted">Ordem pela regra da fila: dias trabalhados no ciclo, folgas restantes e dias fora de operação. Certificado vencido tira a pessoa da lista.</p>
                <Btn variant="primary" onClick={convoke} className="self-start">
                  Convocar por WhatsApp
                </Btn>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col gap-5">
                <h3 className="text-[28px] font-light tracking-[-0.025em]">Convocação</h3>
                <div className="max-w-[420px] rounded-[16px] rounded-tl-[4px] bg-[#dcf8c6] p-4 text-[15px] leading-relaxed text-[#111b21] shadow-[0_6px_16px_-12px_rgba(0,0,0,.5)]">
                  <span className="v2-mono block text-[11px] text-[#075e54]">SLOG CLEAN · Convocação</span>
                  Embarque no dia {embark}. {DEMAND.unit}, limpeza de tanque, 7 dias.
                  <span className="mt-2 block font-medium">Confirma? Responda SIM ou NÃO.</span>
                </div>
                <List>
                  {suggested.map((id) => {
                    const p = byId.get(id)!;
                    const r = responses[id];
                    return (
                      <Row
                        key={id}
                        name={p.name}
                        role={ROLES[p.role]}
                        tag={<Tag tone={r === "sim" ? "ok" : r === "nao" ? "alert" : "neutral"}>{r === "sim" ? "SIM" : r === "nao" ? "NÃO" : "Aguardando"}</Tag>}
                      />
                    );
                  })}
                  {backupIncluded && backup && <Row name={backup.name} role={`${ROLES[backup.role]} · próximo da fila`} tag={<Tag tone="ok">SIM</Tag>} />}
                </List>
                <p className="text-sm text-muted" aria-live="polite">
                  {confirmed} de {needed} confirmados.
                </p>
                <div className="flex flex-wrap gap-2">
                  {waiting && (
                    <Btn variant="primary" onClick={answers}>
                      Simular respostas
                    </Btn>
                  )}
                  {responses[decliner] === "nao" && backup && !backupIncluded && (
                    <Btn variant="primary" onClick={include}>
                      Convocar o próximo da fila
                    </Btn>
                  )}
                  {confirmed >= needed && (
                    <Btn variant="primary" onClick={release}>
                      Seguir para liberação
                    </Btn>
                  )}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="flex flex-col gap-5">
                <h3 className="text-[28px] font-light tracking-[-0.025em]">O que permanece com as pessoas</h3>
                <List>
                  {[
                    ["Liberação da mobilização", "Coordenação de operações"],
                    ["Aptidão, descanso e documentação de segurança", "RH e QHSE"],
                    ["Permissão de trabalho e liberação de espaço confinado", "Profissional responsável"],
                    ["Logística de embarque e contato com o cliente", "Operações"],
                  ].map(([a, b]) => (
                    <Row key={a} name={a} tag={<Tag>{b}</Tag>} />
                  ))}
                </List>
                <p className="max-w-[56ch] text-sm leading-relaxed text-muted">Cada passo fica registrado com autor, horário e versão. O sistema organiza a informação e prepara a convocação; as decisões continuam com os responsáveis.</p>
                <Btn onClick={reset} className="self-start">
                  Reiniciar simulação
                </Btn>
              </div>
            )}
          </div>

          {/* registro do assistente */}
          <aside className="flex flex-col rounded-[20px] border border-line bg-[#fbfcfc] lg:col-span-5" aria-label="Registro do assistente">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <span className="font-medium">Registro do assistente</span>
              <span className="v2-mono flex items-center gap-2 text-[11px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
                Simulação roteirizada
              </span>
            </div>
            <ol ref={logRef} className="flex max-h-[520px] flex-1 flex-col overflow-y-auto px-5" aria-live="polite" data-lenis-prevent>
              {log.map((e, i) => (
                <li key={i} className="v2-panel-in grid grid-cols-[28px_1fr] gap-3 border-b border-line py-4 last:border-b-0">
                  <span className="v2-mono pt-0.5 text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-[15px] leading-relaxed">{e.text}</span>
                    <span className="v2-mono mt-2 block text-[11px] text-muted">Origem: {e.source}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="border-t border-line px-5 py-4 text-xs leading-relaxed text-muted">Nenhuma mensagem é enviada e nenhum dado sai deste navegador. Cada linha do registro informa de onde veio a informação.</p>
          </aside>
        </div>
    </>
  );

  if (embedded) return flow;

  return (
    <section id="simulacao" aria-labelledby="simulacao-title" className="theme-white bg-background text-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHead
            className="lg:col-span-7"
            n="05"
            label="Simulação · sábado à noite"
            title={
              <span id="simulacao-title">
                Da proposta aceita à equipe <Accent>confirmada</Accent>.
              </span>
            }
            lead="O caminho que hoje passa pelo Forms, pela planilha de operações, pela fila e por ligações, feito em um fluxo só. Cada passo deixa registro, e a decisão continua com o time."
          />
          <figure className="relative aspect-[16/7] overflow-hidden rounded-[20px] lg:col-span-5">
            <Image src={shot.still} alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" style={{ objectPosition: "60% 40%" }} />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-[#161b22]/55 to-[#161b22]/5" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[15px] leading-snug text-white">
              {DEMAND.text}
              <span className="v2-mono mt-1 block text-[11px] text-white/60">Imagem ilustrativa · cenário fictício</span>
            </figcaption>
          </figure>
        </div>

        {flow}
      </div>
    </section>
  );
}

function List({ children }: { children: React.ReactNode }) {
  return <ul className="flex flex-col overflow-hidden rounded-[14px] border border-line bg-surface">{children}</ul>;
}
function Row({ name, role, tag }: { name: string; role?: string; tag: React.ReactNode }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 text-sm last:border-b-0">
      <span>
        <span className="font-medium">{name}</span>
        {role && <span className="text-muted"> · {role}</span>}
      </span>
      {tag}
    </li>
  );
}
function Field({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-[14px] border border-line bg-surface p-4">
      <dt className="v2-mono text-[11px] text-muted">{k}</dt>
      <dd className="mt-1">{v}</dd>
    </div>
  );
}
