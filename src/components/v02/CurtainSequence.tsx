"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useMediaQuery, useReducedMotion } from "@/lib/useReducedMotion";

/* ============================================================
   SEQUÊNCIA DE CORTINAS (extraída da hero V02 aprovada)
   Camada 0: abertura (conteúdo livre). Camadas seguintes: cada plano
   sobe como cortina, fica preso e mostra um título. Imagem em parallax,
   só transform e opacity. Movimento reduzido: tudo empilhado.
   ============================================================ */
export type CurtainShot = {
  still: string;
  loop?: string;
  focus: string;
  focusMobile: string;
  shade: number;
  kicker: string;
  title: readonly [string, string, string];
  support: string;
  cotaA: string;
  cotaB: string;
};

const TAIL = 0.1;
const ENTER = 0.6;

const accent = { fontFamily: "var(--font-accent)", fontStyle: "italic" } as const;
const mono = { fontFamily: "var(--font-geist-mono)" } as const;

export function CurtainSequence({
  id,
  labelledBy,
  shots,
  intro,
  screensPerShot = 0.55,
  label,
}: {
  id: string;
  labelledBy?: string;
  shots: readonly CurtainShot[];
  intro: React.ReactNode;
  screensPerShot?: number;
  label?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const wide = useMediaQuery("(min-width: 768px)");
  const [active, setActive] = useState(-1);
  const N = shots.length;
  const SEG = (1 - TAIL) / N;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const idx = p < SEG * ENTER * 0.5 ? -1 : Math.min(N - 1, Math.floor(p / SEG));
    setActive((a) => (a === idx ? a : idx));
  });
  const introOpacity = useTransform(scrollYProgress, [0, SEG * 0.45], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, SEG * 0.6], [0, -60]);

  return (
    <section
      ref={ref}
      id={id}
      data-v2-immersive
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      className="relative bg-[#071426] text-[#f4f5f6]"
      style={reduced ? undefined : { height: `calc(100svh * ${(1 + (N * screensPerShot) / (1 - TAIL)).toFixed(2)})` }}
    >
      <div className={reduced ? "" : "sticky top-0 h-[100svh] min-h-[600px] overflow-hidden"}>
        <motion.div className={reduced ? "relative" : "absolute inset-0"} style={reduced ? undefined : { opacity: introOpacity, y: introY }}>
          {intro}
        </motion.div>
        {shots.map((s, i) => (
          <Curtain key={s.kicker} shot={s} index={i} seg={SEG} progress={scrollYProgress} flow={reduced} wide={wide} active={active === i} />
        ))}
      </div>
    </section>
  );
}

export function Scrim() {
  return (
    <>
      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(22,27,34,.55) 0%, rgba(22,27,34,0) 22%, rgba(22,27,34,0) 45%, rgba(22,27,34,.88) 100%)" }} />
      <div aria-hidden className="absolute inset-0 hidden md:block" style={{ background: "linear-gradient(90deg, rgba(22,27,34,.6) 0%, rgba(22,27,34,0) 55%)" }} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[72%] md:hidden" style={{ background: "linear-gradient(180deg, rgba(22,27,34,0) 0%, rgba(22,27,34,.72) 38%, rgba(22,27,34,.9) 100%)" }} />
    </>
  );
}

function Curtain({ shot: s, index, seg, progress, flow, wide, active }: { shot: CurtainShot; index: number; seg: number; progress: MotionValue<number>; flow: boolean; wide: boolean; active: boolean }) {
  const a = index * seg;
  const b = a + seg * ENTER;
  const y = useTransform(progress, [a, b], ["100%", "0%"]);
  const mediaY = useTransform(progress, [a, b, a + seg], ["-28%", "0%", "4%"]);
  const titleOpacity = useTransform(progress, [a + seg * 0.3, a + seg * 0.62], [0, 1]);
  const titleY = useTransform(progress, [a + seg * 0.3, a + seg * 0.7], [70, 0]);
  const out = useTransform(progress, [a + seg, a + seg + seg * ENTER], [1, 0.94]);

  return (
    <motion.article
      aria-label={s.kicker}
      className={flow ? "relative h-[86svh] min-h-[520px] overflow-hidden" : "absolute inset-0 overflow-hidden will-change-transform"}
      style={flow ? undefined : { y, zIndex: 10 + index }}
    >
      <motion.div className="absolute inset-0" style={flow ? undefined : { scale: out }}>
        <motion.div className="absolute inset-x-0 -inset-y-[6%]" style={flow ? undefined : { y: mediaY }}>
          <Image src={s.still} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: wide ? s.focus : s.focusMobile }} />
          {wide && active && !flow && s.loop && (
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

      <motion.div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-20 md:px-10 md:pb-24" style={flow ? undefined : { opacity: titleOpacity, y: titleY }}>
        <p className="flex items-center gap-3 text-xs text-white/75" style={mono}>
          <span className="text-[#ff6000]">0{index + 1}</span>
          <span aria-hidden className="h-px w-8 bg-white/50" />
          {s.kicker}
        </p>
        <h3 className="mt-4 max-w-[14ch] text-[clamp(2.5rem,7.6vw,7.2rem)] font-light leading-[0.95] tracking-[-0.045em]">
          {s.title[0]}
          <em style={accent}>{s.title[1]}</em>
          {s.title[2]}
        </h3>
        <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-white/80 md:text-lg">{s.support}</p>
      </motion.div>
    </motion.article>
  );
}
