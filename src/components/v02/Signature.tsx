"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { SymbolStage, dockProgress } from "@/components/v02/SymbolStage";
import { useMediaQuery, useReducedMotion } from "@/lib/useReducedMotion";

/* ASSINATURA SLOG ONE
   Desktop: cena presa por uma tela e meia; o scroll monta o símbolo e o
   encaixa na janela do sistema, enquanto o fundo passa do carbono ao mineral.
   Celular: a montagem acontece uma vez, quando o bloco entra na tela.
   Movimento reduzido: símbolo já montado. */
const mix = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);

export function Signature() {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const pinned = desktop && !reduced;
  const [p, setP] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (pinned) setP(Math.round(v * 500) / 500);
  });

  // celular: toca uma vez ao entrar na tela (até o símbolo colorido, sem o encaixe)
  useEffect(() => {
    if (pinned || reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started) return;
        started = true;
        const t0 = performance.now();
        const tick = (now: number) => {
          const v = Math.min(0.86, ((now - t0) / 4200) * 0.86);
          setP(v);
          if (v < 0.86) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [pinned, reduced]);

  const shown = reduced ? 0.86 : p;
  const d = pinned ? dockProgress(shown) : 0;
  const bg = `rgb(${mix(32, 231, d)}, ${mix(34, 231, d)}, ${mix(33, 227, d)})`;

  return (
    <section ref={ref} data-v2-immersive={pinned ? "" : undefined} aria-label="Assinatura SLOG ONE" className="relative" style={{ height: pinned ? "250svh" : undefined, background: bg }}>
      <div className={pinned ? "sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden" : "flex items-center justify-center py-16"} style={{ background: bg }}>
        <SymbolStage p={shown} className="block h-auto max-h-[100svh] w-full max-w-[1500px]" />
      </div>
    </section>
  );
}
