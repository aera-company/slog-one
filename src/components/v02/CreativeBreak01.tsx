"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useMediaQuery, useReducedMotion } from "@/lib/useReducedMotion";

/* CREATIVE BREAK 01 · peça de campanha depois das oportunidades.
   Fotografia em tela cheia com parallax; a headline entra palavra a palavra,
   conduzida pelo scroll. Imagem ilustrativa (não é registro da SLOG CLEAN). */
const L1 = ["A", "complexidade", "está", "na", "operação."];
const L2 = ["Não", "precisa", "estar", "na", "gestão."];

function Word({ p, i, total, from, to, accent, children }: { p: MotionValue<number>; i: number; total: number; from: number; to: number; accent?: boolean; children: string }) {
  const a = from + ((to - from) * i) / total;
  const b = a + (to - from) / total + 0.05;
  const opacity = useTransform(p, [a, b], [0.14, 1]);
  const y = useTransform(p, [a, b], [18, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`inline-block will-change-transform ${accent ? "v2-accent" : ""}`}>
      {children}
    </motion.span>
  );
}

export function CreativeBreak01() {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)");
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(p, [0, 1], ["-9%", "9%"]);
  const scale = useTransform(p, [0, 1], [1.16, 1.04]);
  const bar = useTransform(p, [0.1, 0.4], [0, 1]);

  const line = (words: string[], from: number, to: number, accentLast = false) =>
    words.map((w, i) => (
      <span key={w + i}>
        {reduced ? (
          <span className={accentLast && i === words.length - 1 ? "v2-accent" : ""}>{w}</span>
        ) : (
          <Word p={p} i={i} total={words.length} from={from} to={to} accent={accentLast && i === words.length - 1}>
            {w}
          </Word>
        )}
        {i < words.length - 1 ? " " : ""}
      </span>
    ));

  return (
    <section ref={ref} data-v2-immersive aria-labelledby="break01-title" className="relative flex min-h-[86svh] items-end overflow-hidden bg-[#161b22] text-white md:min-h-[100svh]">
      <motion.div aria-hidden className="absolute inset-[-10%_0]" style={reduced ? undefined : { y, scale }}>
        <Image
          src={mobile ? "/media/v03/break-01-vertical.webp" : "/media/v03/break-01.webp"}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: mobile ? "50% 40%" : "62% 45%" }}
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,20,38,.92)_0%,rgba(7,20,38,.5)_38%,rgba(7,20,38,.08)_70%),linear-gradient(to_right,rgba(7,20,38,.55),transparent_62%)]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-14 pt-40 md:px-10 md:pb-20">
        <motion.span aria-hidden className="mb-8 block h-[3px] w-24 origin-left bg-[#ff6000]" style={reduced ? undefined : { scaleX: bar }} />
        <h2 id="break01-title" className="max-w-[15ch] text-[clamp(2.7rem,8.2vw,8.6rem)] font-light leading-[0.94] tracking-[-0.045em]">
          <span className="block">{line(L1, 0.14, 0.32)}</span>
          <span className="mt-[0.12em] block text-white/95">{line(L2, 0.3, 0.46, true)}</span>
        </h2>
        <p className="v2-mono mt-10 text-[11px] text-white/55">Imagem ilustrativa</p>
      </div>
    </section>
  );
}
