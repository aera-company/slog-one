"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HERO_FILM } from "@/content/heroFilm";
import { useMediaQuery, useReducedMotion } from "@/lib/useReducedMotion";
import { Scrim } from "@/components/v02/CurtainSequence";
import { openFilm } from "@/components/v02/FilmModal";

/* ============================================================
   CHAPTER 01 · SLOG ONE (Executive Edition)
   A abertura aprovada, curta: o filme da hero em tela cheia, o conceito
   e o acesso ao MEET ONE. As cortinas que vinham aqui passaram a contar
   o desafio (capítulo 02), sem repetir argumentos.
   A régua acompanha o filme e um clique pula para o plano.
   ============================================================ */
const SHOTS = HERO_FILM.shots;
const N = SHOTS.length;

const accent = { fontFamily: "var(--font-accent)", fontStyle: "italic" } as const;
const mono = { fontFamily: "var(--font-geist-mono)" } as const;

export function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = useReducedMotion();
  const wide = useMediaQuery("(min-width: 768px)");
  const [shot, setShot] = useState(0);
  const [playing, setPlaying] = useState(false);
  const shotRef = useRef(0);

  // régua: segue o tempo do filme
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const tick = () => {
      const v = videoRef.current;
      if (v) {
        const t = v.currentTime;
        let idx = 0;
        for (let i = 0; i < N; i++) if (t >= SHOTS[i].start) idx = i;
        const end = idx < N - 1 ? SHOTS[idx + 1].start : HERO_FILM.duration;
        const f = Math.min(1, (t - SHOTS[idx].start) / (end - SHOTS[idx].start));
        fillRefs.current.forEach((el, i) => {
          if (el) el.style.transform = `scaleX(${i < idx ? 1 : i === idx ? f : 0})`;
        });
        if (idx !== shotRef.current) {
          shotRef.current = idx;
          setShot(idx);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, wide]);

  const goTo = (i: number) => {
    const v = videoRef.current;
    if (v) {
      v.currentTime = SHOTS[i].start + 0.05;
      v.play().catch(() => {});
    }
  };

  const src = wide ? HERO_FILM.src : HERO_FILM.srcMobile;
  const poster = wide ? HERO_FILM.poster : HERO_FILM.posterMobile;
  const cota = SHOTS[shot];

  return (
    <section id="inicio" data-v2-immersive aria-labelledby="hero-title" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#161b22] text-[#f4f5f6]">
      <div className="absolute inset-0">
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
      </div>
      <Scrim />
      <div aria-hidden className="hero-bar hero-bar-top" />
      <div aria-hidden className="hero-bar hero-bar-bottom" />

      <div key={shot} className="hero-cota absolute right-5 top-[24%] z-10 hidden border-l border-white/70 pl-3 md:right-10 md:block lg:right-[8%]" style={mono}>
        <span className="block text-[13px] text-white">{cota.cotaA}</span>
        <span className="block text-xs text-white/70">{cota.cotaB}</span>
      </div>

      {/* topo */}
      <div className="absolute inset-x-0 top-0 z-30 mx-auto flex max-w-[1440px] items-center justify-between px-5 pt-6 md:px-10 md:pt-8">
        <div className="flex items-center gap-4">
          <Image src="/brand/slog-horizontal-white.svg" alt="SLOG CLEAN SERVICES" width={140} height={62} priority className="h-8 w-auto md:h-9" />
          <span aria-hidden className="hidden h-5 w-px bg-white/40 sm:block" />
          <span className="hidden text-xs text-white/70 sm:block" style={mono}>
            Executive edition · dezembro 2026
          </span>
        </div>
        <Image src="/brand/aera-wordmark-white.png" alt="AERA" width={640} height={110} className="h-[14px] w-auto md:h-4" />
      </div>

      {/* conceito */}
      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-32">
        <h1 id="hero-title" className="overflow-hidden text-[clamp(3.8rem,13.5vw,13rem)] font-light leading-[0.9] tracking-[-0.055em]">
          <span className="hero-rise block">
            SLOG ONE<span className="text-[#ff6000]">.</span>
          </span>
        </h1>
        <div className="mt-5 grid gap-6 md:mt-7 md:grid-cols-12 md:items-end">
          <p className="hero-fade max-w-[20ch] text-[clamp(1.4rem,2.5vw,2.3rem)] font-light leading-[1.1] tracking-[-0.02em] md:col-span-6" style={{ ["--d" as string]: "0.9s" }}>
            Uma operação inteira. <em style={accent}>Uma única inteligência.</em>
          </p>
          <div className="hero-fade flex flex-col gap-5 md:col-span-5 md:col-start-8" style={{ ["--d" as string]: "1.1s" }}>
            <p className="max-w-[44ch] text-[15px] leading-relaxed text-white/75">
              Uma camada de gestão, inteligência e automação sobre as ferramentas que a SLOG CLEAN já usa.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={openFilm} className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#f4f5f6] py-1.5 pl-1.5 pr-6 text-sm font-medium text-[#161b22] transition-transform hover:-translate-y-0.5">
                <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff6000] text-white">
                  <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
                    <path d="M0 0.8v12.4c0 .6.7 1 1.2.7l10.3-6.2c.5-.3.5-1.1 0-1.4L1.2.1C.7-.2 0 .2 0 .8z" />
                  </svg>
                </span>
                Assistir MEET ONE
                <span className="text-[#5b6470]" style={mono}>
                  1:36
                </span>
              </button>
              <a href="#operacao" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 text-sm text-white hover:bg-white/10">
                Ver a jornada
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* régua do filme */}
      {!reduced && (
        <div className="absolute inset-x-0 bottom-0 z-30 mx-auto max-w-[1440px] px-5 pb-6 md:px-10 md:pb-8">
          <ol className="grid grid-cols-4 gap-2 md:gap-4" aria-label="Planos do filme">
            {SHOTS.map((s, i) => (
              <li key={s.label}>
                <button type="button" onClick={() => goTo(i)} aria-current={i === shot ? "true" : undefined} className="group flex w-full flex-col gap-2 pt-3 text-left">
                  <span className="relative block h-px w-full bg-white/25">
                    <span
                      ref={(el) => {
                        fillRefs.current[i] = el;
                      }}
                      className="absolute inset-0 origin-left bg-white"
                      style={{ transform: "scaleX(0)" }}
                    />
                  </span>
                  <span className={`flex items-baseline gap-2 text-xs transition-colors ${i === shot ? "text-white" : "text-white/50 group-hover:text-white/80"}`} style={mono}>
                    <span>0{i + 1}</span>
                    <span className="hidden sm:inline">{s.label}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[11px] text-white/45" style={mono}>
            Imagens ilustrativas · dados de demonstração
          </p>
        </div>
      )}
    </section>
  );
}
