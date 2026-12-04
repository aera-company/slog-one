"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PAINS, PAIN_CLOSING } from "@/data/pains";
import { openDemoTab, scrollToId } from "@/lib/scrollTo";
import { useMediaQuery, useReducedMotion } from "@/lib/useReducedMotion";

/* ============================================================
   02 · O QUE OUVIMOS
   Rolagem horizontal: no desktop a seção fica presa e o scroll move
   o trilho (curta, ~2 telas). No celular e em movimento reduzido o
   trilho é arrastável, com snap nativo.
   ============================================================ */
const SPEED = 0.7; // telas de scroll por tela de trilho (menor = mais curto)

export function Pains() {
  const wrapRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const pinned = desktop && !reduced;
  const [dist, setDist] = useState(0);

  useEffect(() => {
    if (!pinned) return;
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setDist(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * dist);

  return (
    <section
      ref={wrapRef}
      id="dores"
      aria-labelledby="dores-title"
      className="theme-orange relative bg-background text-foreground"
      style={pinned ? { height: `calc(100svh + ${Math.round(dist * SPEED)}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-14" : "py-16"}>
        <motion.div
          ref={trackRef}
          style={pinned ? { x, willChange: "transform" } : undefined}
          className={pinned ? "flex w-max flex-1 items-stretch" : "snap-track flex items-stretch"}
        >
          {/* abertura */}
          <div className="flex w-[86vw] shrink-0 flex-col justify-center gap-6 px-5 md:px-10 lg:w-[44vw]">
            <span className="label-mono flex items-center gap-3">
              02 <span aria-hidden className="h-px w-8 bg-ink" /> O que ouvimos
            </span>
            <h2 id="dores-title" className="font-display text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.95]">
              Nas palavras de quem toca a operação.
            </h2>
            <p className="max-w-[40ch] text-lg leading-relaxed">
              Trechos da nossa conversa de 04/12. Cada dor aponta para um pedaço do sistema.
            </p>
            <p className="label-mono flex items-center gap-2">
              {pinned ? "Role para avançar" : "Arraste para o lado"} <span aria-hidden>→</span>
            </p>
          </div>

          {PAINS.map((p, i) => (
            <article
              key={p.id}
              className="flex w-[82vw] shrink-0 flex-col justify-between gap-8 border-l border-ink/25 px-6 py-8 sm:w-[60vw] md:px-8 lg:w-[30vw] lg:py-12 xl:w-[27vw]"
            >
              <header className="flex items-start justify-between gap-4">
                <span className="font-display text-6xl leading-none text-transparent [-webkit-text-stroke:1.5px_var(--ink)] lg:text-7xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="label-mono rounded-full border border-ink/40 px-2.5 py-1">aos {p.at}</span>
              </header>
              <div>
                <span className="label-mono">{p.theme}</span>
                <blockquote className="font-display mt-3 text-[clamp(1.5rem,2.2vw,2.1rem)] leading-[1.08] [font-weight:700]">
                  “{p.quote}”
                </blockquote>
              </div>
              <footer className="flex flex-col gap-4 border-t border-ink/25 pt-5">
                <p className="text-[15px] leading-snug">
                  <strong className="font-semibold">No SLOG ONE:</strong> {p.answer}
                </p>
                <button
                  type="button"
                  onClick={() => (p.tab ? openDemoTab(p.tab) : scrollToId("discovery"))}
                  className="inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-slog-blue"
                >
                  {p.cta} <span aria-hidden>→</span>
                </button>
              </footer>
            </article>
          ))}

          {/* fecho */}
          <div className="flex w-[86vw] shrink-0 flex-col justify-center gap-6 bg-slog-blue px-6 py-10 text-white md:px-12 lg:w-[46vw]">
            <span className="label-mono text-white/80">aos {PAIN_CLOSING.at}</span>
            <blockquote className="font-display text-[clamp(1.9rem,3.4vw,3.4rem)] leading-[1.02]">“{PAIN_CLOSING.quote}”</blockquote>
            <p className="max-w-[40ch] text-white/85">É esse o ponto de partida: devolver tempo para uma equipe enxuta.</p>
          </div>
        </motion.div>

        {pinned && (
          <div aria-hidden className="mx-10 mb-6 h-[3px] shrink-0 bg-ink/20">
            <motion.div className="h-full origin-left bg-ink" style={{ scaleX: scrollYProgress }} />
          </div>
        )}
        <p className={`label-mono px-5 md:px-10 ${pinned ? "pb-5" : "pt-6"}`}>Trechos editados para leitura · página privada</p>
      </div>
    </section>
  );
}
