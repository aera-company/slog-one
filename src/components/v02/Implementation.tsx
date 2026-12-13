"use client";

import { useState } from "react";
import Image from "next/image";
import { Accent, SectionHead } from "@/components/v02/ui";
import { HERO_FILM } from "@/content/heroFilm";
import { openDemoTab, type DemoTab } from "@/lib/scrollTo";

/* ============================================================
   05 · IMPLEMENTAÇÃO
   Seis etapas na ordem combinada em 08/12 (Equipe primeiro), sem prazos nem valores. A seleção de uma etapa mostra
   as frentes, o critério de conclusão e o que já pode ser visto na
   demonstração. Sequência proposta, a confirmar após a imersão.
   ============================================================ */
type Item = { name: string; tab?: DemoTab };
type Stage = { n: string; name: string; summary: string; items: Item[]; done: string; shot: number };

const STAGES: Stage[] = [
  {
    n: "01",
    name: "Equipe",
    summary: "Quem embarca, com que critério e com tudo válido. A base de dados certa desde o primeiro dia.",
    items: [
      { name: "Escala e fila operacional por ciclos", tab: "pessoas" },
      { name: "Validade de NR, ASO e certificados", tab: "pessoas" },
      { name: "Convocação por WhatsApp · SIM ou NÃO" },
      { name: "Número de proposta e de OS gerados uma única vez" },
      { name: "Login pela conta da empresa e registro de alterações" },
    ],
    done: "Uma convocação real feita pelo sistema, com fila, validade e resposta registradas, e nenhum número duplicado.",
    shot: 1,
  },
  {
    n: "02",
    name: "Operação diária",
    summary: "O RDO no celular, no modelo que a SLOG CLEAN já usa, mesmo sem sinal a bordo.",
    items: [
      { name: "RDO offline com sincronização", tab: "operacao" },
      { name: "Fotos e evidências por tanque", tab: "operacao" },
      { name: "Curva S por tanque" },
      { name: "Aceite de campo e certificado de limpeza" },
    ],
    done: "Uma operação inteira registrada no RDO, sem perda de dados em período sem sinal.",
    shot: 2,
  },
  {
    n: "03",
    name: "Medição",
    summary: "Do RDO ao boletim de medição, conferindo o executado com o contratado.",
    items: [{ name: "Conferência de receita", tab: "receita" }, { name: "Boletim de medição e prazos" }, { name: "Relatório técnico" }],
    done: "Um boletim de medição montado a partir dos RDOs e validado pela gerência.",
    shot: 3,
  },
  {
    n: "04",
    name: "Propostas",
    summary: "O Forms e o app de propostas conectados à OS, sem redigitação.",
    items: [{ name: "Integração com o Forms e o app atual", tab: "propostas" }, { name: "Tabelas por cliente e modalidade", tab: "propostas" }, { name: "Histórico e versões" }],
    done: "Uma proposta aceita vira OS e equipe sem ninguém copiar dados.",
    shot: 0,
  },
  {
    n: "05",
    name: "Recursos",
    summary: "Equipamentos e materiais com identificação, uso e manutenção.",
    items: [{ name: "Equipamentos e manutenção", tab: "ativos" }, { name: "Estoque mínimo e consumo por operação" }, { name: "Custos e margem" }],
    done: "Saída, retorno e manutenção rastreados. Custos conciliados com fonte autorizada.",
    shot: 3,
  },
  {
    n: "06",
    name: "Inteligência",
    summary: "Consulta e automação sobre uma base que já está organizada.",
    items: [{ name: "Assistente de consulta", tab: "assistente" }, { name: "Automações e integrações" }],
    done: "Respostas rastreáveis e revisão por responsáveis. Nenhuma ação crítica é executada de forma autônoma.",
    shot: 0,
  },
];

export function Implementation() {
  const [sel, setSel] = useState(0);
  const s = STAGES[sel];
  const shot = HERO_FILM.shots[s.shot];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (sel + (e.key === "ArrowRight" ? 1 : STAGES.length - 1)) % STAGES.length;
    setSel(next);
    document.getElementById(`impl-tab-${next}`)?.focus();
  };

  return (
    <section id="implementacao" aria-labelledby="implementacao-title" className="theme-white bg-background text-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          n="06"
          size="xl"
          label="Implementação"
          title={
            <span id="implementacao-title">
              Uma etapa de <Accent>cada vez</Accent>, começando pela equipe.
            </span>
          }
          lead="A ordem saiu da conversa com o time: primeiro a equipe, depois o dia a dia da operação, a medição e as propostas. Cada etapa entrega algo em uso antes da próxima começar."
        />

        {/* trilho das etapas */}
        <div role="tablist" aria-label="Etapas de implementação" onKeyDown={onKey} className="mt-14 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {STAGES.map((st, i) => {
            const on = i === sel;
            return (
              <button
                key={st.n}
                id={`impl-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="impl-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setSel(i)}
                className="group flex flex-col gap-3 text-left"
              >
                <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-[#c4c9cf]">
                  <span className="absolute inset-0 origin-left bg-[#082c9c] transition-transform duration-500 ease-out" style={{ transform: `scaleX(${i <= sel ? 1 : 0})` }} />
                </span>
                <span className="flex items-baseline gap-3">
                  <span className={`v2-mono text-[11px] ${on ? "text-[#ff6000]" : "text-muted"}`}>Etapa {st.n}</span>
                </span>
                <span className={`text-[clamp(1.05rem,1.6vw,1.45rem)] leading-tight tracking-[-0.02em] transition-colors ${on ? "font-medium" : "text-muted group-hover:text-foreground"}`}>{st.name}</span>
              </button>
            );
          })}
        </div>

        {/* painel da etapa */}
        <div id="impl-panel" role="tabpanel" aria-labelledby={`impl-tab-${sel}`} key={sel} className="v2-panel-in v2-shadow mt-8 grid overflow-hidden rounded-[24px] border border-line bg-[#f4f5f6] lg:grid-cols-12">
          <div className="flex flex-col gap-8 p-6 md:p-10 lg:col-span-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
              <span aria-hidden className="text-[clamp(4.5rem,9vw,8.5rem)] font-extralight leading-[0.8] tracking-[-0.06em] text-[#c4c9cf]">
                {s.n}
              </span>
              <div className="pt-1">
                <h3 className="text-[clamp(1.6rem,2.6vw,2.4rem)] font-light leading-[1.05] tracking-[-0.03em]">{s.name}</h3>
                <p className="mt-3 max-w-[44ch] leading-relaxed text-muted">{s.summary}</p>
              </div>
            </div>

            <ul className="flex flex-col border-t border-line">
              {s.items.map((it, i) => (
                <li key={it.name} className="flex min-h-14 items-center justify-between gap-4 border-b border-line py-2">
                  <span className="flex items-baseline gap-4">
                    <span className="v2-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span>{it.name}</span>
                  </span>
                  {it.tab ? (
                    <button
                      type="button"
                      onClick={() => openDemoTab(it.tab!)}
                      className="v2-mono flex min-h-11 shrink-0 items-center gap-2 rounded-full px-3 text-[11px] text-muted transition-colors hover:bg-[#e9ebee] hover:text-foreground"
                    >
                      Ver<span className="hidden sm:inline"> na demonstração</span> <span aria-hidden>↗</span>
                    </button>
                  ) : (
                    <span className="v2-mono shrink-0 px-3 text-[11px] text-muted"><span className="hidden sm:inline">A detalhar com o time</span><span className="sm:hidden">A detalhar</span></span>
                  )}
                </li>
              ))}
            </ul>

            <div className="rounded-[16px] bg-[#e9ebee] p-5">
              <p className="v2-mono flex items-center gap-2 text-[11px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
                Etapa concluída quando
              </p>
              <p className="mt-2 max-w-[58ch] leading-relaxed">{s.done}</p>
            </div>
          </div>

          <figure className="relative min-h-[260px] lg:col-span-5">
            <Image src={shot.still} alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#161b22]/70 via-transparent to-transparent" />
            <figcaption className="v2-mono absolute bottom-4 left-5 text-[11px] text-white/70">Imagem ilustrativa</figcaption>
          </figure>
        </div>

        <p className="mt-6 max-w-[72ch] text-sm leading-relaxed text-muted">Sequência a validar com o time de operações. As planilhas seguem como base nas primeiras etapas. Prazos e investimentos fazem parte da proposta de implementação.</p>
      </div>
    </section>
  );
}
