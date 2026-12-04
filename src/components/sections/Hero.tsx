"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MEDIA } from "@/content/media";
import { LinkBtn } from "@/components/ui/primitives";
import { useMediaQuery, useReducedMotion } from "@/lib/useReducedMotion";

/* ============================================================
   01 · ABERTURA
   Composição do moodboard: fundo claro, wordmark gigante em azul e
   laranja, e o filme da unidade num quadro de corte diagonal. Três
   camadas com parallax (wordmark, quadro, fichas flutuantes).
   ============================================================ */
export function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const wide = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yWord = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const yFrame = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const yChipA = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yChipB = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const m = (y: typeof yWord) => (reduced ? undefined : { y });

  return (
    <section ref={ref} id="inicio" aria-labelledby="inicio-title" className="theme-white relative overflow-hidden bg-white text-foreground">
      {/* canto azul + filete laranja, como no moodboard */}
      <div aria-hidden className="absolute -left-10 top-0 h-44 w-28 -skew-x-[18deg] bg-slog-blue md:w-40" />
      <div aria-hidden className="absolute left-[4.5rem] top-0 h-48 w-[3px] -skew-x-[18deg] bg-slog-orange md:left-[7.5rem]" />

      <div className="relative mx-auto flex min-h-[max(100svh,680px)] max-w-[1440px] flex-col px-5 pb-8 pt-24 md:px-10 md:pt-28">
        <div className="fade-in flex flex-wrap items-center gap-x-5 gap-y-2 pl-24 md:pl-40" style={{ ["--delay" as string]: "0.05s" }}>
          <Image src="/brand/slog-horizontal-color.svg" alt="SLOG CLEAN SERVICES" width={150} height={67} priority className="h-9 w-auto" />
          <span aria-hidden className="h-6 w-px bg-line-strong" />
          <span className="label-mono text-muted">Discovery · 08/12/2026</span>
        </div>

        <motion.h1
          id="inicio-title"
          style={m(yWord)}
          className="font-display fade-in relative z-10 mt-6 whitespace-nowrap text-[clamp(3.6rem,15.2vw,15rem)] italic leading-[0.86] [font-stretch:118%] [font-weight:900] md:mt-8"
        >
          <span className="text-slog-blue">SLOG</span> <span className="text-slog-orange">ONE.</span>
        </motion.h1>

        <div className="relative mt-6 grid flex-1 gap-8 md:mt-8 md:grid-cols-12">
          <div className="fade-in relative z-10 flex flex-col md:col-span-5 lg:col-span-4" style={{ ["--delay" as string]: "0.35s" }}>
            <p className="label-mono text-slog-blue">Sistema inteligente de operações</p>
            <p className="font-display mt-4 text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.05]">
              Operações complexas.
              <br />
              Inteligência conectada.
              <br />
              <span className="text-slog-orange">Um só sistema.</span>
            </p>
            <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-muted">
              Pessoas, propostas, operações e equipamentos no mesmo lugar, do jeito que a SLOG CLEAN trabalha.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkBtn href="#dores" variant="primary">
                Começar
              </LinkBtn>
              <LinkBtn href="#demonstracao">Ver funcionando</LinkBtn>
            </div>
            <p className="label-mono mt-auto hidden pt-10 text-muted md:block">Industrial precision. Human intelligence.</p>
          </div>

          {/* quadro do filme */}
          <div className="relative min-h-[46svh] md:absolute md:-bottom-8 md:-right-10 md:top-[-3.5rem] md:w-[66%] lg:w-[68%]">
            <motion.div style={m(yFrame)} className="absolute inset-0">
              <div aria-hidden className="absolute inset-0 bg-slog-orange [clip-path:polygon(17.4%_0,100%_0,100%_100%,-0.6%_100%)]" />
              <div className="absolute inset-0 overflow-hidden bg-ink [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
                {MEDIA.heroPoster && (
                  <Image src={MEDIA.heroPoster} alt="" fill priority sizes="(min-width: 768px) 68vw, 100vw" className="object-cover object-[72%_center]" />
                )}
                {MEDIA.heroVideo && !reduced && wide && (
                  <video
                    className="absolute inset-0 h-full w-full object-cover object-[72%_center] opacity-0 transition-opacity duration-[1400ms] ease-out"
                    src={MEDIA.heroVideo}
                    poster={MEDIA.heroVideoPoster ?? undefined}
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    aria-hidden
                    onPlaying={(e) => {
                      e.currentTarget.style.opacity = "1";
                    }}
                  />
                )}
              </div>
            </motion.div>

            {/* fichas flutuantes: o sistema lendo a operação */}
            <motion.div style={m(yChipA)} className="fade-in absolute bottom-[34%] left-[26%] z-10 hidden rounded-lg bg-white p-4 shadow-[0_24px_60px_-20px_rgba(17,20,24,0.55)] md:block" >
              <span className="label-mono text-slog-blue">Operação DEMO-0042</span>
              <p className="mt-1 text-sm font-semibold">Tanque 15 · 200 m³</p>
              <div className="mt-2 h-1.5 w-44 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full w-[40%] rounded-full bg-slog-orange" />
              </div>
              <p className="mt-1 text-xs text-muted">Dia 12 de 30 · equipe de 8</p>
            </motion.div>
            <motion.div style={m(yChipB)} className="fade-in absolute bottom-[10%] right-[8%] z-10 hidden rounded-lg bg-slog-blue p-4 text-white shadow-[0_24px_60px_-20px_rgba(0,44,188,0.7)] lg:block">
              <span className="label-mono text-white/80">Disponíveis agora</span>
              <p className="font-display mt-1 text-3xl">12</p>
              <p className="text-xs text-white/80">de 42 profissionais</p>
            </motion.div>
            <span className="label-mono absolute bottom-3 right-3 z-10 rounded-sm bg-ink/60 px-2 py-1 text-[10px] text-white/85 md:bottom-12 md:right-14">
              Imagem ilustrativa · dados fictícios
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
