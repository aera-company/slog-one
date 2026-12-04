"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

/* Desloca o conteúdo conforme o elemento atravessa a tela.
   `amount` em px: positivo desce, negativo sobe. Parado em movimento reduzido. */
export function Parallax({ children, amount = 60, className = "" }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  return (
    <motion.div ref={ref} className={className} style={reduced ? undefined : { y, willChange: "transform" }}>
      {children}
    </motion.div>
  );
}

/* Faixa de fotografia em tela cheia com parallax e texto sobreposto. */
export function PhotoBand({
  src,
  children,
  position = "50% 50%",
  className = "",
}: {
  src: string;
  children: ReactNode;
  position?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <div ref={ref} className={`theme-dark relative flex min-h-[78svh] items-end overflow-hidden bg-ink text-foreground ${className}`}>
      <motion.div aria-hidden className="absolute inset-x-0 -inset-y-[14%]" style={reduced ? undefined : { y, willChange: "transform" }}>
        <Image src={src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/10" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/25 to-transparent" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-12 pt-40 md:px-10 md:pb-16">{children}</div>
      <span className="label-mono absolute right-4 top-20 rounded-sm bg-ink/60 px-2 py-1 text-[10px] text-white/80">Imagem ilustrativa</span>
    </div>
  );
}
