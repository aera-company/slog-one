"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "@/components/v02/motion";
import { useMediaQuery, useReducedMotion } from "@/lib/useReducedMotion";

/* CREATIVE BREAK 02 · antes da implementação e da imersão.
   Estrutura diferente do primeiro break: um quadro sobre o azul cobalto que
   se abre até a tela cheia, com a câmera recuando devagar sobre o oceano.
   A headline entra linha a linha, uma única vez. Imagem ilustrativa. */
export function CreativeBreak02() {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)");
  const [textRef, seen] = useInView<HTMLDivElement>("0px 0px -30% 0px");
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const inset = useTransform(p, [0.12, 0.46], [mobile ? 5 : 9, 0]);
  const radius = useTransform(p, [0.12, 0.46], [28, 0]);
  const clip = useTransform([inset, radius], ([i, r]) => `inset(${i}% round ${r}px)`);
  const scale = useTransform(p, [0, 1], [1.28, 1.02]);
  const wash = useTransform(p, [0.1, 0.7], [0.78, 0.42]);

  return (
    <section ref={ref} data-v2-immersive aria-labelledby="break02-title" className="relative bg-[#082c9c] text-white">
      <motion.div className="relative flex min-h-[86svh] items-start overflow-hidden md:min-h-[100svh] md:items-center" style={reduced ? undefined : { clipPath: clip }}>
        <motion.div aria-hidden className="absolute inset-0" style={reduced ? undefined : { scale }}>
          <Image
            src={mobile ? "/media/v03/break-02-vertical.webp" : "/media/v03/break-02.webp"}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: mobile ? "50% 70%" : "70% 60%" }}
          />
        </motion.div>
        {/* tratamento em azul cobalto, preservando a fotografia */}
        <motion.div aria-hidden className="absolute inset-0 bg-[#082c9c] mix-blend-color" style={reduced ? { opacity: 0.6 } : { opacity: wash }} />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(105deg,rgba(8,44,156,.72)_0%,rgba(8,44,156,.28)_46%,transparent_72%)]" />

        <div ref={textRef} className={`relative mx-auto w-full max-w-[1440px] px-5 py-24 md:px-10 ${seen ? "is-in" : ""}`}>
          <p className="v3-fade v2-mono flex items-center gap-3 text-xs text-white/70">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
            SLOG ONE
          </p>
          <h2 id="break02-title" className="mt-8 max-w-[14ch] text-[clamp(2.5rem,6.6vw,7rem)] font-light leading-[0.98] tracking-[-0.045em]">
            <span className="v3-mask">
              <span>Menos tempo gerenciando.</span>
            </span>
            <span className="v3-mask" style={{ "--d": "0.18s" } as React.CSSProperties}>
              <span>
                Mais tempo fazendo a empresa <em className="v2-accent">crescer</em>.
              </span>
            </span>
          </h2>
          <p className="v3-fade v2-mono mt-12 text-[11px] text-white/60" style={{ "--d": "0.5s" } as React.CSSProperties}>
            Imagem ilustrativa
          </p>
        </div>
      </motion.div>
    </section>
  );
}
