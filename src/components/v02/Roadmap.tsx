"use client";

import { useState } from "react";
import Image from "next/image";
import { Accent, SectionHead } from "@/components/v02/ui";
import { HERO_FILM } from "@/content/heroFilm";

/* ============================================================
   CHAPTER 05 · ROADMAP
   Quatro fases do núcleo operacional, na ordem definida em 08/12.
   O RDO digital fica na Fase 02 (divisão incremental do alinhamento
   mais recente; o backlog do documento do Anderson o coloca no MVP:
   divergência registrada, sujeita à confirmação final do escopo).
   Expansões futuras numa faixa compacta. Sem valores nem prazos.
   ============================================================ */
type Phase = { n: string; name: string; label: string; summary: string; items: string[]; shot: number };

const PHASES: Phase[] = [
  {
    n: "01",
    name: "Operational Flow",
    label: "Implantação inicial",
    summary: "Da proposta aceita à equipe confirmada, com números únicos e a operação visível.",
    items: [
      "Integração com a base de propostas",
      "Identificação do aceite comercial",
      "Abertura e numeração de OS",
      "Vínculo entre proposta e ordens de serviço",
      "Fila operacional",
      "Sugestão de equipes",
      "Validade de treinamentos e certificações",
      "Confirmação humana da escala",
      "Preparação da convocação",
      "Painel de ocupação e acompanhamento operacional",
    ],
    shot: 1,
  },
  {
    n: "02",
    name: "Field Intelligence",
    label: "Evolução",
    summary: "O campo registrando no celular, mesmo sem sinal.",
    items: ["RDO digital", "Funcionamento offline", "Horários e stand-by", "Evidências fotográficas", "Assinaturas", "Sincronização", "Curva S por tanque"],
    shot: 2,
  },
  {
    n: "03",
    name: "Document Intelligence",
    label: "Evolução",
    summary: "Documentos que se montam a partir do que o campo registrou.",
    items: ["Certificados de serviço pré-preenchidos", "Minutas de relatórios técnicos", "Organização de evidências", "Automação documental", "Revisão, aprovação e versionamento"],
    shot: 3,
  },
  {
    n: "04",
    name: "Management & Revenue",
    label: "Evolução",
    summary: "Medição, prazos e indicadores com base em dados conferidos.",
    items: ["Boletins de medição", "Conferência dos serviços executados", "Pendências", "Alertas", "Prazos e SLAs", "Indicadores gerenciais"],
    shot: 0,
  },
];

const EXPANSION = [
  { name: "Asset Intelligence", d: "Equipamentos, TAG e manutenção" },
  { name: "Supply Intelligence", d: "Estoque, compras e consumo" },
  { name: "Business Performance", d: "Custos e rentabilidade" },
  { name: "Advanced AI & Automation", d: "Assistente e automações" },
];

export function Roadmap() {
  const [sel, setSel] = useState(0);
  const p = PHASES[sel];
  const shot = HERO_FILM.shots[p.shot];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (sel + (e.key === "ArrowRight" ? 1 : PHASES.length - 1)) % PHASES.length;
    setSel(next);
    document.getElementById(`rm-tab-${next}`)?.focus();
  };

  return (
    <section id="roadmap" aria-labelledby="roadmap-title" className="theme-white bg-background text-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-28">
        <SectionHead
          n="05"
          label="Roadmap"
          title={
            <span id="roadmap-title">
              O núcleo, <Accent>fase a fase</Accent>.
            </span>
          }
          lead="Quatro fases que evoluem o mesmo núcleo operacional. A Fase 01 é a implantação inicial; as seguintes são dimensionadas e contratadas progressivamente."
        />

        <div role="tablist" aria-label="Fases" onKeyDown={onKey} className="mt-12 grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4">
          {PHASES.map((ph, i) => {
            const on = i === sel;
            return (
              <button
                key={ph.n}
                id={`rm-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="rm-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setSel(i)}
                className="group flex flex-col gap-3 text-left"
              >
                <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-[#c4c9cf]">
                  <span className="absolute inset-0 origin-left transition-transform duration-500 ease-out" style={{ transform: `scaleX(${i <= sel ? 1 : 0})`, background: i === 0 ? "#ff6000" : "#082c9c" }} />
                </span>
                <span className={`v2-mono text-[11px] ${on ? "text-[#ff6000]" : "text-muted"}`}>
                  Fase {ph.n} · {ph.label}
                </span>
                <span className={`text-[clamp(1.05rem,1.6vw,1.45rem)] leading-tight tracking-[-0.02em] transition-colors ${on ? "font-medium" : "text-muted group-hover:text-foreground"}`}>{ph.name}</span>
              </button>
            );
          })}
        </div>

        <div id="rm-panel" role="tabpanel" aria-labelledby={`rm-tab-${sel}`} key={sel} className="v2-panel-in v2-shadow mt-8 grid overflow-hidden rounded-[24px] border border-line bg-[#f4f5f6] lg:grid-cols-12">
          <div className="flex flex-col gap-6 p-6 md:p-10 lg:col-span-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
              <span aria-hidden className="text-[clamp(4.5rem,9vw,8rem)] font-extralight leading-[0.8] tracking-[-0.06em] text-[#c4c9cf]">
                {p.n}
              </span>
              <div className="pt-1">
                <p className={`v2-mono text-[11px] ${sel === 0 ? "text-[#ff6000]" : "text-muted"}`}>{p.label}</p>
                <h3 className="mt-1 text-[clamp(1.6rem,2.6vw,2.4rem)] font-light leading-[1.05] tracking-[-0.03em]">{p.name}</h3>
                <p className="mt-3 max-w-[48ch] leading-relaxed text-muted">{p.summary}</p>
              </div>
            </div>
            <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {p.items.map((it, i) => (
                <li key={it} className="flex min-h-12 items-baseline gap-4 border-b border-line py-3">
                  <span className="v2-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="relative min-h-[220px] lg:col-span-4">
            <Image src={shot.still} alt="" fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#161b22]/70 via-transparent to-transparent" />
            <figcaption className="v2-mono absolute bottom-4 left-5 text-[11px] text-white/70">Imagem ilustrativa</figcaption>
          </figure>
        </div>

        {/* expansão futura */}
        <div className="mt-6 rounded-[24px] border border-dashed border-line-strong p-5 md:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-lg tracking-[-0.015em]">Ecossistema de expansão</p>
            <p className="v2-mono text-[11px] text-muted">módulos futuros · dimensionados à parte</p>
          </div>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {EXPANSION.map((x) => (
              <li key={x.name} className="rounded-[16px] bg-[#f4f5f6] px-4 py-3">
                <span className="block text-sm font-medium">{x.name}</span>
                <span className="block text-sm text-muted">{x.d}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 max-w-[80ch] text-sm text-muted">Sem prazos ou valores nesta apresentação. A gestão de resíduos segue fora do escopo.</p>
      </div>
    </section>
  );
}
