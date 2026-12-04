"use client";

import { useEffect, useRef, useState } from "react";
import { Accent, SectionHead } from "@/components/v02/ui";
import { OPPORTUNITIES, type Opportunity } from "@/data/opportunities";
import { openDemoTab } from "@/lib/scrollTo";

/* 01 · OPORTUNIDADES ESTRATÉGICAS
   Trilho horizontal livre: arraste, setas, teclado e trackpad. O scroll
   vertical da página nunca é sequestrado. */
export function Opportunities() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const card = rail.querySelector<HTMLElement>("[data-card]");
        if (!card) return;
        const step = card.offsetWidth + 16;
        setIndex(Math.max(0, Math.min(OPPORTUNITIES.length - 1, Math.round(rail.scrollLeft / step))));
      });
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => rail.removeEventListener("scroll", onScroll);
  }, []);

  const go = (dir: number) => {
    const rail = railRef.current;
    const card = rail?.querySelector<HTMLElement>("[data-card]");
    if (!rail || !card) return;
    rail.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <section id="oportunidades" aria-labelledby="oportunidades-title" className="theme-white bg-background text-foreground">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHead
              n="01"
              label="Oportunidades estratégicas"
              title={
                <span id="oportunidades-title">
                  Onde a tecnologia pode gerar <Accent>valor</Accent> para a SLOG CLEAN.
                </span>
              }
              lead="A integração entre processos, pessoas e informações cria oportunidades para ampliar a eficiência operacional, aprimorar o controle financeiro e fortalecer a capacidade de gestão do negócio."
            />
            <div className="mt-8 flex items-center gap-3">
              <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Oportunidade anterior" className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong transition-colors hover:bg-surface disabled:opacity-35">
                ←
              </button>
              <button type="button" onClick={() => go(1)} disabled={index === OPPORTUNITIES.length - 1} aria-label="Próxima oportunidade" className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong transition-colors hover:bg-surface disabled:opacity-35">
                →
              </button>
              <span className="v2-mono ml-2 text-sm tabular-nums text-muted" aria-live="polite">
                {String(index + 1).padStart(2, "0")} / {String(OPPORTUNITIES.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        <div className="-mx-5 lg:col-span-8 lg:mx-0 lg:-mr-10">
          <div
            ref={railRef}
            tabIndex={0}
            role="group"
            aria-label="Oportunidades: use as setas para percorrer"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
            className="snap-track flex scroll-px-5 gap-4 px-5 pb-2 lg:scroll-pl-0 lg:pl-0 lg:pr-10"
          >
            {OPPORTUNITIES.map((o, i) => (
              <Card key={o.n} o={o} active={i === index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({ o, active }: { o: Opportunity; active: boolean }) {
  return (
    <article
      data-card
      className={`flex min-h-[440px] w-[82vw] shrink-0 flex-col justify-between rounded-[20px] border p-6 transition-[background-color,border-color,box-shadow] duration-300 sm:w-[360px] md:p-7 ${
        active ? "v2-shadow border-line-strong bg-[#fbfbf9]" : "border-line bg-transparent"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-6xl font-light leading-none tracking-[-0.04em] text-[#c5c7c5]">{o.n}</span>
        <Glyph kind={o.glyph} />
      </div>
      <div>
        <h3 className="text-[22px] font-medium leading-snug tracking-[-0.015em]">{o.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{o.text}</p>
        <p className="v2-mono mt-5 border-t border-line pt-4 text-xs text-muted">{o.fronts}</p>
        <button type="button" onClick={() => openDemoTab(o.tab)} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">
          Ver no sistema <span aria-hidden>→</span>
        </button>
      </div>
    </article>
  );
}

/* Ilustrações de linha, uma por oportunidade. O laranja marca o ponto da ideia. */
function Glyph({ kind }: { kind: Opportunity["glyph"] }) {
  const s = { fill: "none", stroke: "#202221", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const sig = "#ff5c00";
  return (
    <svg viewBox="0 0 112 84" className="h-[84px] w-[112px]" aria-hidden>
      {kind === "bars" && (
        <>
          <defs>
            <pattern id="op-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="5" stroke={sig} strokeWidth="1.8" />
            </pattern>
          </defs>
          <rect x="18" y="14" width="30" height="58" rx="7" {...s} />
          <rect x="62" y="30" width="30" height="42" rx="7" {...s} />
          <rect x="62" y="14" width="30" height="16" rx="5" fill="url(#op-hatch)" stroke={sig} strokeWidth="1.2" />
        </>
      )}
      {kind === "doc" && (
        <>
          <path d="M30 10 H70 L86 26 V74 H30 Z" {...s} />
          <path d="M70 10 V26 H86 M42 40 H74 M42 50 H74 M42 60 H60" {...s} />
          <circle cx="78" cy="62" r="5" fill={sig} />
        </>
      )}
      {kind === "arcs" && (
        <>
          <path d="M14 70 A42 42 0 0 1 98 70" {...s} />
          <path d="M28 70 A28 28 0 0 1 84 70" {...s} strokeOpacity="0.35" />
          <path d="M28 70 A28 28 0 0 1 68 46" fill="none" stroke={sig} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="56" cy="70" r="3" fill="#202221" />
        </>
      )}
      {kind === "timeline" && (
        <>
          <path d="M14 42 H98" {...s} />
          {[22, 44, 66, 88].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="42" r="5" fill={i === 2 ? sig : "#fbfbf9"} stroke={i === 2 ? sig : "#202221"} strokeWidth="1.4" />
              <path d={`M${x} ${i % 2 ? 50 : 34} V${i % 2 ? 66 : 18}`} {...s} strokeOpacity="0.4" />
            </g>
          ))}
        </>
      )}
      {kind === "seal" && (
        <>
          <circle cx="56" cy="38" r="24" {...s} />
          <path d="M56 14 A24 24 0 0 1 79 45" fill="none" stroke={sig} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M46 38 L53 45 L67 31 M44 60 L38 78 L56 70 L74 78 L68 60" {...s} />
        </>
      )}
      {kind === "tag" && (
        <>
          <path d="M14 22 H70 L98 42 L70 62 H14 Z" {...s} />
          <circle cx="74" cy="42" r="5" fill={sig} />
          <path d="M26 35 H54 M26 49 H44" {...s} />
        </>
      )}
      {kind === "prompt" && (
        <>
          <rect x="12" y="20" width="88" height="34" rx="17" {...s} />
          <path d="M28 37 H58" {...s} />
          <path d="M66 30 V44" stroke={sig} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M30 64 H82 M30 72 H62" {...s} strokeOpacity="0.4" />
        </>
      )}
    </svg>
  );
}
