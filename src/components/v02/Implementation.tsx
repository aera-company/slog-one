"use client";

import { useState } from "react";
import Image from "next/image";
import { Accent, SectionHead } from "@/components/v02/ui";
import { HERO_FILM } from "@/content/heroFilm";
import { openDemoTab, type DemoTab } from "@/lib/scrollTo";

/* ============================================================
   05 · IMPLEMENTAÇÃO
   Quatro etapas, sem prazos nem valores. A seleção de uma etapa mostra
   as frentes, o critério de conclusão e o que já pode ser visto na
   demonstração. Sequência proposta, a confirmar após a imersão.
   ============================================================ */
type Item = { name: string; tab?: DemoTab };
type Stage = { n: string; name: string; summary: string; items: Item[]; done: string; shot: number };

const STAGES: Stage[] = [
  {
    n: "01",
    name: "Fundação operacional",
    summary: "O ciclo central do negócio em uma única plataforma, da demanda ao relatório.",
    items: [
      { name: "Pessoas e escala", tab: "pessoas" },
      { name: "Propostas", tab: "propostas" },
      { name: "Operações e ordens de serviço", tab: "operacao" },
      { name: "Relatórios", tab: "operacao" },
      { name: "Treinamentos", tab: "pessoas" },
      { name: "Conferência de receita", tab: "receita" },
    ],
    done: "Uma operação piloto percorrida da demanda ao relatório, com as regras aprovadas pela SLOG CLEAN.",
    shot: 2,
  },
  {
    n: "02",
    name: "Recursos e ativos",
    summary: "Equipamentos e materiais com identificação, histórico e manutenção programada.",
    items: [{ name: "Identificação e inventário", tab: "ativos" }, { name: "Manutenção preventiva", tab: "ativos" }, { name: "Estoque mínimo" }, { name: "Compras e consumo por operação" }],
    done: "Saída, retorno e manutenção rastreados. Integração com o sistema de compras conforme viabilidade.",
    shot: 3,
  },
  {
    n: "03",
    name: "Desempenho do negócio",
    summary: "Receita, custos e margem acompanhados por operação, com base em dados conciliados.",
    items: [{ name: "Medição avançada", tab: "receita" }, { name: "Custos e margem" }, { name: "Rotinas administrativas" }, { name: "Documentação para auditoria" }],
    done: "Custos conciliados com fonte autorizada e validados pelas áreas financeira e de QHSE.",
    shot: 0,
  },
  {
    n: "04",
    name: "Inteligência avançada",
    summary: "Consulta, automação e integração sobre uma base de dados já estruturada.",
    items: [{ name: "Assistente de consulta", tab: "assistente" }, { name: "Automações" }, { name: "Integrações" }],
    done: "Respostas rastreáveis e revisão por responsáveis. Nenhuma ação crítica é executada de forma autônoma.",
    shot: 1,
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
          n="05"
          size="xl"
          label="Implementação"
          title={
            <span id="implementacao-title">
              Uma evolução <Accent>estruturada</Accent> do negócio.
            </span>
          }
          lead="Uma implementação modular, orientada pelas prioridades da SLOG CLEAN, permitindo evolução progressiva, validação operacional e geração de valor desde os primeiros ciclos."
        />

        {/* trilho das etapas */}
        <div role="tablist" aria-label="Etapas de implementação" onKeyDown={onKey} className="mt-14 grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4">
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
                    <span className="v2-mono shrink-0 px-3 text-[11px] text-muted"><span className="hidden sm:inline">A detalhar na imersão</span><span className="sm:hidden">Na imersão</span></span>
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

        <p className="mt-6 max-w-[72ch] text-sm leading-relaxed text-muted">Sequência proposta, a confirmar após a imersão. Prazos e investimentos fazem parte da proposta de implementação.</p>
      </div>
    </section>
  );
}
