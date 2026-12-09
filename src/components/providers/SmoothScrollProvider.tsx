"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

type Props = { children: React.ReactNode };

export function SmoothScrollProvider({ children }: Props) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Respeita prefers-reduced-motion: sem suavização de scroll.
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
      syncTouch: false, // Safari-safe: evita stutter no iOS
      touchMultiplier: 1.1,
      anchors: { offset: -56 }, // links #secao rolam suave e param abaixo do header
    });
    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    // O html tem altura fixa (h-full), então o Lenis não percebe sozinho quando
    // a página cresce (ex.: troca de tela sem recarregar, como na condição
    // comercial depois da senha). Observa o corpo e recalcula o limite.
    const ro = new ResizeObserver(() => lenis.resize());
    ro.observe(document.body);
    for (const el of Array.from(document.body.children)) ro.observe(el);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // reducedMotion="user" → o Framer respeita prefers-reduced-motion
  // automaticamente em todos os reveals/hover.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
