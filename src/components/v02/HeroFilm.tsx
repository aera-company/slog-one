"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { HERO_FILM } from "@/content/heroFilm";
import { useMediaQuery, useReducedMotion } from "@/lib/useReducedMotion";

/* ============================================================
   HERO V02 · filme + sequência presa
   Camada 0: o filme em tela cheia com o título (abertura de cinema).
   Camadas 1 a 4: cada plano sobe como uma cortina conforme o scroll
   e fica preso na tela, com um título de destaque. A imagem de dentro
   se move mais devagar que a cortina (parallax). Só transform e
   opacity. Movimento reduzido: tudo empilhado, sem prender.
   ============================================================ */
const SHOTS = HERO_FILM.shots;
const N = SHOTS.length;
const TAIL = 0.1; // respiro no fim, para o último título ficar em cena
const SEG = (1 - TAIL) / N; // fatia de scroll por plano
const ENTER = 0.6; // fração da fatia usada para a cortina subir
const SCREENS_PER_SHOT = 0.72; // telas de scroll por plano (curto de propósito)

const accent = { fontFamily: "var(--font-accent)", fontStyle: "italic" } as const;
const mono = { fontFamily: "var(--font-geist-mono)" } as const;

export function HeroFilm() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = useReducedMotion();
  const wide = useMediaQuery("(min-width: 768px)");
  const [filmShot, setFilmShot] = useState(0); // plano do filme (camada 0)
  const [active, setActive] = useState(-1); // cortina ativa (-1 = filme)
  const [playing, setPlaying] = useState(false);
  const filmShotRef = useRef(0);
  const progressRef = useRef(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  // qual cortina está em cena; pausa o filme quando ele fica coberto
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    progressRef.current = p;
    const idx = p < SEG * ENTER * 0.5 ? -1 : Math.min(N - 1, Math.floor(p / SEG));
    setActive((a) => (a === idx ? a : idx));
    const v = videoRef.current;
    if (v) {
      if (p > SEG * ENTER && !v.paused) v.pause();
      else if (p <= SEG * ENTER && v.paused) v.play().catch(() => {});
    }
  });

  // régua: segue o tempo do filme no topo e o scroll durante a sequência
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const tick = () => {
      const p = progressRef.current;
      let idx = 0;
      let f = 0;
      if (p > 0.004) {
        idx = Math.min(N - 1, Math.floor(p / SEG));
        f = Math.min(1, (p - idx * SEG) / SEG);
      } else if (videoRef.current) {
        const t = videoRef.current.currentTime;
        for (let i = 0; i < N; i++) if (t >= SHOTS[i].start) idx = i;
        const end = idx < N - 1 ? SHOTS[idx + 1].start : HERO_FILM.duration;
        f = Math.min(1, (t - SHOTS[idx].start) / (end - SHOTS[idx].start));
      }
      fillRefs.current.forEach((el, i) => {
        if (el) el.style.transform = `scaleX(${i < idx ? 1 : i === idx ? f : 0})`;
      });
      if (idx !== filmShotRef.current) {
        filmShotRef.current = idx;
        setFilmShot(idx);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, wide]);

  // clicar na régua leva ao plano correspondente da sequência
  const goTo = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const y = el.offsetTop + scrollable * (i * SEG + SEG * (ENTER + 0.12));
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y });
  };

  const introCopyOpacity = useTransform(scrollYProgress, [0, SEG * 0.3], [1, 0]);
  const introCopyY = useTransform(scrollYProgress, [0, SEG * 0.5], [0, -80]);
  const filmScale = useTransform(scrollYProgress, [0, SEG], [1, 1.08]);

  const src = wide ? HERO_FILM.src : HERO_FILM.srcMobile;
  const poster = wide ? HERO_FILM.poster : HERO_FILM.posterMobile;
  const cota = SHOTS[filmShot];

  return (
    <section
      ref={sectionRef}
      id="inicio"
      data-v2-immersive
      aria-labelledby="hero-title"
      className="relative bg-[#161b22] text-[#f4f5f6]"
      style={reduced ? undefined : { height: `calc(100svh * ${(1 + (N * SCREENS_PER_SHOT) / (1 - TAIL)).toFixed(2)})` }}
    >
      <div className={reduced ? "" : "sticky top-0 h-[100svh] min-h-[600px] overflow-hidden"}>
        {/* ---------- camada 0: o filme ---------- */}
        <div className={reduced ? "relative h-[100svh] min-h-[600px] overflow-hidden" : "absolute inset-0"}>
          <motion.div className="absolute inset-0" style={reduced ? undefined : { scale: filmScale }}>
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
          <Scrim />
          <div aria-hidden className="hero-bar hero-bar-top" />
          <div aria-hidden className="hero-bar hero-bar-bottom" />

          {active < 0 && (
            <div key={filmShot} className="hero-cota absolute right-5 top-[24%] z-10 hidden border-l border-white/70 pl-3 md:right-10 md:block lg:right-[8%]" style={mono}>
              <span className="block text-[13px] text-white">{cota.cotaA}</span>
              <span className="block text-xs text-white/70">{cota.cotaB}</span>
            </div>
          )}

          <motion.div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-32" style={reduced ? undefined : { opacity: introCopyOpacity, y: introCopyY }}>
            <h1 id="hero-title" className="overflow-hidden text-[clamp(3.8rem,13.5vw,13rem)] font-light leading-[0.9] tracking-[-0.055em]">
              <span className="hero-rise block">
                SLOG ONE<span className="text-[#ff6000]">.</span>
              </span>
            </h1>
            <div className="mt-5 grid gap-6 md:mt-7 md:grid-cols-12 md:items-end">
              <p className="hero-fade max-w-[22ch] text-[clamp(1.3rem,2.3vw,2.1rem)] font-light leading-[1.12] tracking-[-0.02em] md:col-span-6" style={{ ["--d" as string]: "0.9s" }}>
                Inteligência aplicada à gestão de <em style={accent}>operações industriais</em>.
              </p>
              <div className="hero-fade flex flex-col gap-5 md:col-span-5 md:col-start-8" style={{ ["--d" as string]: "1.1s" }}>
                <p className="max-w-[44ch] text-[15px] leading-relaxed text-white/75">
                  Uma plataforma integrada para gestão comercial, operacional e financeira, concebida a partir da realidade da SLOG CLEAN.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a href="#oportunidades" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#f4f5f6] px-6 text-sm font-medium text-[#161b22] transition-transform hover:-translate-y-0.5">
                    Conheça a solução <span aria-hidden>→</span>
                  </a>
                  <a href="#demonstracao" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 text-sm text-white hover:bg-white/10">
                    Ver a demonstração
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ---------- camadas 1 a 4: os planos com título ---------- */}
        {SHOTS.map((s, i) => (
          <ShotPanel key={s.label} index={i} progress={scrollYProgress} flow={reduced} wide={wide} active={active === i} />
        ))}

        {/* ---------- topo e régua, sempre por cima ---------- */}
        <div className={`${reduced ? "absolute" : "absolute"} inset-x-0 top-0 z-30 mx-auto flex max-w-[1440px] items-center justify-between px-5 pt-6 md:px-10 md:pt-8`}>
          <div className="flex items-center gap-4">
            <Image src="/brand/slog-horizontal-white.svg" alt="SLOG CLEAN SERVICES" width={140} height={62} priority className="h-8 w-auto md:h-9" />
            <span aria-hidden className="hidden h-5 w-px bg-white/40 sm:block" />
            <span className="hidden text-xs text-white/70 sm:block" style={mono}>
              Discovery · 08/12/2026
            </span>
          </div>
          <Image src="/brand/aera-wordmark-white.png" alt="AERA" width={640} height={110} className="h-[14px] w-auto md:h-4" />
        </div>

        {!reduced && (
          <div className="absolute inset-x-0 bottom-0 z-30 mx-auto max-w-[1440px] px-5 pb-6 md:px-10 md:pb-8">
            <ol className="grid grid-cols-4 gap-2 md:gap-4" aria-label="Planos">
              {SHOTS.map((s, i) => (
                <li key={s.label}>
                  <button type="button" onClick={() => goTo(i)} aria-current={i === filmShot ? "true" : undefined} className="group flex w-full flex-col gap-2 pt-3 text-left">
                    <span className="relative block h-px w-full bg-white/25">
                      <span
                        ref={(el) => {
                          fillRefs.current[i] = el;
                        }}
                        className="absolute inset-0 origin-left bg-white"
                        style={{ transform: "scaleX(0)" }}
                      />
                    </span>
                    <span className={`flex items-baseline gap-2 text-xs transition-colors ${i === filmShot ? "text-white" : "text-white/50 group-hover:text-white/80"}`} style={mono}>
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
      </div>
    </section>
  );
}

function Scrim() {
  return (
    <>
      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(22,27,34,.55) 0%, rgba(22,27,34,0) 22%, rgba(22,27,34,0) 45%, rgba(22,27,34,.88) 100%)" }} />
      <div aria-hidden className="absolute inset-0 hidden md:block" style={{ background: "linear-gradient(90deg, rgba(22,27,34,.6) 0%, rgba(22,27,34,0) 55%)" }} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[72%] md:hidden" style={{ background: "linear-gradient(180deg, rgba(22,27,34,0) 0%, rgba(22,27,34,.72) 38%, rgba(22,27,34,.9) 100%)" }} />
    </>
  );
}

/* Um plano da sequência: cortina que sobe, imagem em parallax e título. */
function ShotPanel({ index, progress, flow, wide, active }: { index: number; progress: MotionValue<number>; flow: boolean; wide: boolean; active: boolean }) {
  const s = SHOTS[index];
  const a = index * SEG;
  const b = a + SEG * ENTER;
  const y = useTransform(progress, [a, b], ["100%", "0%"]);
  const mediaY = useTransform(progress, [a, b, a + SEG], ["-28%", "0%", "4%"]);
  const titleOpacity = useTransform(progress, [a + SEG * 0.3, a + SEG * 0.62], [0, 1]);
  const titleY = useTransform(progress, [a + SEG * 0.3, a + SEG * 0.7], [70, 0]);
  // quando a próxima cortina sobe, esta recua um pouco: profundidade
  const out = useTransform(progress, [a + SEG, a + SEG + SEG * ENTER], [1, 0.94]);

  return (
    <motion.article
      aria-label={s.kicker}
      className={flow ? "relative h-[86svh] min-h-[520px] overflow-hidden" : "absolute inset-0 overflow-hidden will-change-transform"}
      style={flow ? undefined : { y, zIndex: 10 + index }}
    >
      <motion.div className="absolute inset-0" style={flow ? undefined : { scale: out }}>
        <motion.div className="absolute inset-x-0 -inset-y-[6%]" style={flow ? undefined : { y: mediaY }}>
          <Image src={s.still} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: wide ? s.focus : s.focusMobile }} />
          {wide && active && !flow && (
            <video className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: s.focus }} src={s.loop} poster={s.still} autoPlay muted loop playsInline aria-hidden />
          )}
        </motion.div>
        <Scrim />
        {s.shade > 0 && <div aria-hidden className="absolute inset-0 bg-[#161b22]" style={{ opacity: s.shade }} />}
      </motion.div>

      <div className="absolute right-5 top-[24%] hidden border-l border-white/70 pl-3 md:right-10 md:block lg:right-[8%]" style={mono}>
        <span className="block text-[13px] text-white">{s.cotaA}</span>
        <span className="block text-xs text-white/70">{s.cotaB}</span>
      </div>

      <motion.div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-28 md:px-10 md:pb-32" style={flow ? undefined : { opacity: titleOpacity, y: titleY }}>
        <p className="flex items-center gap-3 text-xs text-white/75" style={mono}>
          <span className="text-[#ff6000]">0{index + 1}</span>
          <span aria-hidden className="h-px w-8 bg-white/50" />
          {s.kicker}
        </p>
        <h2 className="mt-4 max-w-[13ch] text-[clamp(2.7rem,8.4vw,8rem)] font-light leading-[0.94] tracking-[-0.045em]">
          {s.title[0]}
          <em style={accent}>{s.title[1]}</em>
          {s.title[2]}
        </h2>
        <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-white/80 md:text-lg">{s.support}</p>
      </motion.div>
    </motion.article>
  );
}
