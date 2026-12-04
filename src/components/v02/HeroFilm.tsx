"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { HERO_FILM } from "@/content/heroFilm";
import { useMediaQuery, useReducedMotion } from "@/lib/useReducedMotion";

/* ============================================================
   HERO V02 · cinematográfica
   Filme em tela cheia com quatro planos. Abertura de cinema (as
   barras recuam), título em máscara, e uma régua de planos na base
   que acompanha o tempo do filme e permite saltar entre eles. Sobre
   o filme, uma "leitura do sistema" muda a cada plano: a operação
   vista pelo SLOG ONE. Movimento reduzido: pôster parado.
   ============================================================ */
const SHOTS = HERO_FILM.shots;

export function HeroFilm() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = useReducedMotion();
  const wide = useMediaQuery("(min-width: 768px)");
  const [shot, setShot] = useState(0);
  const [playing, setPlaying] = useState(false);
  const shotRef = useRef(0);

  // régua de planos: preenchimento direto por ref, estado só quando muda o plano
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let raf = 0;
    const tick = () => {
      const t = v.currentTime;
      let idx = 0;
      for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i].start) idx = i;
      const end = idx < SHOTS.length - 1 ? SHOTS[idx + 1].start : HERO_FILM.duration;
      const f = Math.min(1, (t - SHOTS[idx].start) / (end - SHOTS[idx].start));
      fillRefs.current.forEach((el, i) => {
        if (el) el.style.transform = `scaleX(${i < idx ? 1 : i === idx ? f : 0})`;
      });
      if (idx !== shotRef.current) {
        shotRef.current = idx;
        setShot(idx);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, wide]);

  const seek = (i: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = SHOTS[i].start + 0.05;
    v.play().catch(() => {});
  };

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const filmScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const filmY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const veil = useTransform(scrollYProgress, [0, 1], [0, 0.75]);

  const src = wide ? HERO_FILM.src : HERO_FILM.srcMobile;
  const poster = wide ? HERO_FILM.poster : HERO_FILM.posterMobile;
  const cur = SHOTS[shot];

  return (
    <section ref={sectionRef} id="inicio" aria-labelledby="hero-title" className="relative h-[max(100svh,640px)] overflow-hidden bg-[#202221] text-[#f5f5f2]">
      {/* filme */}
      <motion.div className="absolute inset-0" style={reduced ? undefined : { scale: filmScale, y: filmY }}>
        <Image src={poster} alt="" fill priority sizes="100vw" className="object-cover" />
        {!reduced && (
          <video
            key={src}
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${playing ? "opacity-100" : "opacity-0"}`}
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            onPlaying={() => setPlaying(true)}
          />
        )}
      </motion.div>

      {/* luz: escurece base e esquerda para a tipografia */}
      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(32,34,33,.55) 0%, rgba(32,34,33,0) 22%, rgba(32,34,33,0) 45%, rgba(32,34,33,.88) 100%)" }} />
      <div aria-hidden className="absolute inset-0 hidden md:block" style={{ background: "linear-gradient(90deg, rgba(32,34,33,.6) 0%, rgba(32,34,33,0) 55%)" }} />
      {/* no celular o texto ocupa a largura toda: véu extra na metade de baixo */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[72%] md:hidden" style={{ background: "linear-gradient(180deg, rgba(32,34,33,0) 0%, rgba(32,34,33,.72) 38%, rgba(32,34,33,.9) 100%)" }} />
      <motion.div aria-hidden className="absolute inset-0 bg-[#202221]" style={{ opacity: reduced ? 0 : veil }} />

      {/* abertura de cinema: barras que recuam */}
      <div aria-hidden className="hero-bar hero-bar-top" />
      <div aria-hidden className="hero-bar hero-bar-bottom" />

      {/* topo */}
      <div className="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-[1440px] items-center justify-between px-5 pt-6 md:px-10 md:pt-8">
        <div className="flex items-center gap-4">
          <Image src="/brand/slog-horizontal-white.svg" alt="SLOG CLEAN SERVICES" width={140} height={62} priority className="h-8 w-auto md:h-9" />
          <span aria-hidden className="hidden h-5 w-px bg-white/40 sm:block" />
          <span className="hidden text-xs text-white/70 sm:block" style={{ fontFamily: "var(--font-geist-mono)" }}>
            Discovery · 08/12/2026
          </span>
        </div>
        <span className="text-sm font-medium tracking-[0.2em] text-white/85">AERA</span>
      </div>

      {/* leitura do sistema sobre o filme */}
      <div key={shot} className="hero-cota absolute right-5 top-[24%] z-10 hidden border-l border-white/70 pl-3 md:right-10 md:block lg:right-[8%]" style={{ fontFamily: "var(--font-geist-mono)" }}>
        <span className="block text-[13px] text-white">{cur.cotaA}</span>
        <span className="block text-xs text-white/70">{cur.cotaB}</span>
      </div>

      {/* texto */}
      <motion.div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-32" style={reduced ? undefined : { y: copyY }}>
        <h1 id="hero-title" className="overflow-hidden text-[clamp(3.8rem,13.5vw,13rem)] font-light leading-[0.9] tracking-[-0.055em]">
          <span className="hero-rise block">
            SLOG ONE<span className="text-[#ff5c00]">.</span>
          </span>
        </h1>
        <div className="mt-5 grid gap-6 md:mt-7 md:grid-cols-12 md:items-end">
          <p className="hero-fade max-w-[22ch] text-[clamp(1.3rem,2.3vw,2.1rem)] font-light leading-[1.12] tracking-[-0.02em] md:col-span-6" style={{ ["--d" as string]: "0.9s" }}>
            Inteligência aplicada à gestão de <em style={{ fontFamily: "var(--font-accent)", fontStyle: "italic" }}>operações industriais</em>.
          </p>
          <div className="hero-fade flex flex-col gap-5 md:col-span-5 md:col-start-8" style={{ ["--d" as string]: "1.1s" }}>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-white/75">
              Uma plataforma integrada para gestão comercial, operacional e financeira, concebida a partir da realidade da SLOG CLEAN.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#oportunidades" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#f5f5f2] px-6 text-sm font-medium text-[#202221] transition-transform hover:-translate-y-0.5">
                Conheça a solução <span aria-hidden>→</span>
              </a>
              <a href="#demonstracao" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 text-sm text-white hover:bg-white/10">
                Ver a demonstração
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* régua de planos */}
      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1440px] px-5 pb-6 md:px-10 md:pb-8">
        <ol className="grid grid-cols-4 gap-2 md:gap-4" aria-label="Planos do filme">
          {SHOTS.map((s, i) => (
            <li key={s.label}>
              <button
                type="button"
                onClick={() => seek(i)}
                aria-current={i === shot ? "true" : undefined}
                disabled={reduced}
                className="group flex w-full flex-col gap-2 pt-3 text-left"
              >
                <span className="relative block h-px w-full bg-white/25">
                  <span
                    ref={(el) => {
                      fillRefs.current[i] = el;
                    }}
                    className="absolute inset-0 origin-left bg-white"
                    style={{ transform: "scaleX(0)" }}
                  />
                </span>
                <span className={`flex items-baseline gap-2 text-xs transition-colors ${i === shot ? "text-white" : "text-white/50 group-hover:text-white/80"}`} style={{ fontFamily: "var(--font-geist-mono)" }}>
                  <span>0{i + 1}</span>
                  <span className="hidden sm:inline">{s.label}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[11px] text-white/45" style={{ fontFamily: "var(--font-geist-mono)" }}>
          Imagens ilustrativas · dados de demonstração
        </p>
      </div>
    </section>
  );
}
