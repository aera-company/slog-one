"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Accent, SectionHead } from "@/components/v02/ui";
import { Btn, Tag } from "@/components/ui/primitives";
import { ProposalGenerator } from "@/components/demo/ProposalGenerator";
import { PROFESSIONALS, ROLES } from "@/data/demo";
import { EMERGENCY_DEMAND } from "@/data/scenario";
import { HERO_FILM } from "@/content/heroFilm";
import { evaluate, matchTeam, suggestSelection } from "@/lib/teamMatch";
import { brl2, dateBR } from "@/lib/format";
import type { Professional } from "@/lib/types";

/* ============================================================
   04 · SIMULAÇÃO COMERCIAL E OPERACIONAL
   Seis etapas, da demanda à aprovação. O assistente aparece como um
   registro rastreável: cada linha traz a origem do dado. Simulação
   sobre dados de demonstração: nada é enviado, mobilizado ou aprovado.
   ============================================================ */
type Entry = { text: string; source: string };

const STEPS = ["Recebimento da demanda", "Consulta de equipe", "Confirmação de disponibilidade", "Elaboração da proposta", "Abertura da operação", "Revisão e aprovação"] as const;

const DEMAND = {
  client: "Cliente Demo A",
  unit: "FPSO Demo Alfa",
  text: "Solicitação de equipe para limpeza de tanque em espaço confinado, com embarque previsto para o dia seguinte e duração estimada de sete dias.",
};

const DECLINER_INDEX = 4; // um profissional indisponível na simulação
const FIRST: Entry = { text: "Demanda registrada. Requisitos identificados: 1 supervisor, 1 técnico de segurança, 3 ajudantes e 1 resgatista.", source: "Solicitação do cliente" };

export function Simulation() {
  const [step, setStep] = useState(0);
  const [log, setLog] = useState<Entry[]>([FIRST]);
  const [responses, setResponses] = useState<Record<string, "aguardando" | "confirmou" | "recusou">>({});
  const [backupIncluded, setBackupIncluded] = useState(false);
  const [draft, setDraft] = useState<{ total: number; version: number } | null>(null);
  const logRef = useRef<HTMLOListElement | null>(null);

  const matches = useMemo(() => matchTeam(PROFESSIONALS, EMERGENCY_DEMAND), []);
  const suggested = useMemo(() => suggestSelection(matches), [matches]);
  const byId = useMemo(() => new Map(PROFESSIONALS.map((p) => [p.id, p])), []);
  const decliner = suggested[DECLINER_INDEX];
  const needed = EMERGENCY_DEMAND.requirements.reduce((a, r) => a + r.count, 0);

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

  const confirmed = Object.values(responses).filter((r) => r === "confirmou").length + (backupIncluded ? 1 : 0);

  const consult = () => {
    const excluded = matches.flatMap((m) => m.excluded).length;
    add({
      text: `${suggested.length} profissionais elegíveis para o período. ${excluded} disponíveis não atendem aos requisitos por qualificação vencida ou ausente.`,
      source: "Cadastro e matriz de treinamentos",
    });
    setStep(1);
  };
  const request = () => {
    const r: Record<string, "aguardando"> = {};
    suggested.forEach((id) => (r[id] = "aguardando"));
    setResponses(r);
    add({ text: "Pedidos de confirmação registrados. Em produção, o envio ocorre por canal oficial, com consentimento.", source: "Simulação" });
    setStep(2);
  };
  const answers = () => {
    const r: Record<string, "confirmou" | "recusou"> = {};
    suggested.forEach((id) => (r[id] = id === decliner ? "recusou" : "confirmou"));
    setResponses(r);
    add({
      text: `${suggested.length - 1} confirmações recebidas. ${byId.get(decliner)?.name ?? "Um profissional"} indisponível.${backup ? ` Alternativa identificada: ${backup.name}, com retorno de folga antes do embarque, sujeito à liberação do RH.` : ""}`,
      source: "Escala e respostas",
    });
  };
  const include = () => {
    setBackupIncluded(true);
    add({ text: `Equipe completa: ${needed} de ${needed}. A liberação da mobilização permanece com o responsável.`, source: "Liberação do RH" });
  };
  const onDraft = (s: { total: number; version: number }) => {
    setDraft(s);
    add({ text: `Rascunho de proposta v${s.version} gerado em diária: ${brl2(s.total)}. Sujeito a revisão comercial.`, source: "Tabela de preços de demonstração" });
  };
  const open = () => {
    add({ text: "Operação DEMO-0049 aberta como rascunho. Pendências: aceite do cliente, documentação de segurança revisada e liberação da mobilização.", source: "Operações" });
    setStep(4);
  };
  const reset = () => {
    setStep(0);
    setResponses({});
    setBackupIncluded(false);
    setDraft(null);
    setLog([FIRST]);
  };

  const shot = HERO_FILM.shots[1];

  return (
    <section id="simulacao" aria-labelledby="simulacao-title" className="theme-white bg-background text-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHead
            className="lg:col-span-7"
            n="04"
            label="Simulação comercial e operacional"
            title={
              <span id="simulacao-title">
                Da demanda comercial à <Accent>mobilização</Accent> operacional.
              </span>
            }
            lead="Conheça como a integração entre Comercial, Operações e Gestão de Pessoas pode agilizar a resposta ao cliente, a elaboração de propostas e o planejamento de novas operações."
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

        {/* trilho de etapas */}
        <ol className="mt-12 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 lg:grid-cols-6" aria-label="Etapas da simulação">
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
                  <p className="v2-mono text-xs text-muted">Demanda recebida</p>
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
                <Btn variant="primary" onClick={consult} className="self-start">
                  Consultar equipe
                </Btn>
              </div>
            )}

            {step === 1 && (
              <div className="flex flex-col gap-5">
                <h3 className="text-[28px] font-light tracking-[-0.025em]">Equipe sugerida</h3>
                <List>
                  {suggested.map((id) => {
                    const p = byId.get(id)!;
                    return <Row key={id} name={p.name} role={ROLES[p.role]} tag={<Tag>Elegível · não confirmado</Tag>} />;
                  })}
                </List>
                <Btn variant="primary" onClick={request} className="self-start">
                  Solicitar confirmação
                </Btn>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-5">
                <h3 className="text-[28px] font-light tracking-[-0.025em]">Confirmação de disponibilidade</h3>
                <List>
                  {suggested.map((id) => {
                    const p = byId.get(id)!;
                    const r = responses[id];
                    return (
                      <Row
                        key={id}
                        name={p.name}
                        role={ROLES[p.role]}
                        tag={<Tag tone={r === "confirmou" ? "ok" : r === "recusou" ? "alert" : "neutral"}>{r === "confirmou" ? "Confirmado" : r === "recusou" ? "Indisponível" : "Aguardando"}</Tag>}
                      />
                    );
                  })}
                  {backupIncluded && backup && <Row name={backup.name} role={`${ROLES[backup.role]} · retorno de folga`} tag={<Tag tone="ok">Confirmado · liberado pelo RH</Tag>} />}
                </List>
                <p className="text-sm text-muted" aria-live="polite">
                  {confirmed} de {needed} confirmados.
                </p>
                <div className="flex flex-wrap gap-2">
                  {Object.values(responses).every((r) => r === "aguardando") && (
                    <Btn variant="primary" onClick={answers}>
                      Simular respostas
                    </Btn>
                  )}
                  {responses[decliner] === "recusou" && backup && !backupIncluded && (
                    <Btn variant="primary" onClick={include}>
                      Incluir alternativa liberada pelo RH
                    </Btn>
                  )}
                  {confirmed >= needed && (
                    <Btn variant="primary" onClick={() => setStep(3)}>
                      Elaborar proposta
                    </Btn>
                  )}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col gap-5">
                <h3 className="text-[28px] font-light tracking-[-0.025em]">Elaboração da proposta</h3>
                <ProposalGenerator
                  idPrefix="sim-pg"
                  compact
                  onDraft={onDraft}
                  preset={{ clientId: "demo-a", service: "Limpeza de tanque", setting: "offshore", modality: "diaria", days: 7, crew: { supervisor: 1, tecnico_seguranca: 1, ajudante: 3, resgatista: 1 }, includeReport: true }}
                />
                <Btn variant="primary" disabled={!draft} onClick={open} className="self-start">
                  {draft ? "Abrir operação" : "Gere o rascunho para continuar"}
                </Btn>
              </div>
            )}

            {step === 4 && (
              <div className="flex flex-col gap-5">
                <div>
                  <p className="v2-mono text-xs text-muted">Nova operação · rascunho</p>
                  <h3 className="mt-1 text-[28px] font-light tracking-[-0.025em]">DEMO-0049 · {DEMAND.unit}</h3>
                </div>
                <dl className="grid gap-3 text-sm sm:grid-cols-3">
                  <Field k="Embarque" v={`${dateBR(EMERGENCY_DEMAND.start)} · 06:00`} />
                  <Field k="Equipe" v={`${needed} confirmados`} />
                  <Field k="Proposta" v={draft ? `v${draft.version} · ${brl2(draft.total)}` : "pendente"} />
                </dl>
                <List>
                  {[
                    ["Aceite do cliente e pedido de compra", "Aguardando"],
                    ["Documentação de segurança revisada por QHSE", "Pendente"],
                    ["Liberação da mobilização", "Pendente"],
                    ["Logística de embarque", "A confirmar"],
                  ].map(([a, b]) => (
                    <Row key={a} name={a} tag={<Tag tone="warn">{b}</Tag>} />
                  ))}
                </List>
                <Btn variant="primary" onClick={() => setStep(5)} className="self-start">
                  Seguir para revisão
                </Btn>
              </div>
            )}

            {step === 5 && (
              <div className="flex flex-col gap-5">
                <h3 className="text-[28px] font-light tracking-[-0.025em]">O que permanece com as pessoas</h3>
                <List>
                  {[
                    ["Preço final, condições e validade", "Comercial"],
                    ["Elegibilidade final, aptidão e descanso", "RH e QHSE"],
                    ["Emissão de permissão de trabalho e liberação de atividade crítica", "Profissional responsável"],
                    ["Envio da proposta e comunicação com o cliente", "Comercial"],
                  ].map(([a, b]) => (
                    <Row key={a} name={a} tag={<Tag>{b}</Tag>} />
                  ))}
                </List>
                <p className="max-w-[56ch] text-sm leading-relaxed text-muted">Cada passo fica registrado com autor, horário e versão. O sistema organiza a informação e prepara os rascunhos; as decisões continuam com os responsáveis.</p>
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
