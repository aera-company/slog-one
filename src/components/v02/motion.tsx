"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Movimento da V3: entradas tipográficas e escalonadas, disparadas uma vez
   quando o bloco entra na tela. O CSS (classes v3-*) faz a animação e
   respeita prefers-reduced-motion. */
export function useInView<T extends Element>(margin = "0px 0px -12% 0px") {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: margin, threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, margin]);
  return [ref, seen] as const;
}

/** Bloco que entra subindo. Com `stagger`, os filhos diretos entram em sequência. */
export function Reveal({ children, className = "", stagger = false, delay = 0 }: { children: ReactNode; className?: string; stagger?: boolean; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`${stagger ? "v3-stagger" : "v3-rise"} ${seen ? "is-in" : ""} ${className}`} style={delay ? ({ "--d": `${delay}s` } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}

/** Contagem discreta até o valor, quando o número entra na tela. */
export function CountUp({ to, format, duration = 900 }: { to: number; format?: (n: number) => string; duration?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>("0px");
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sem animação: vai direto ao valor
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      setV(to * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  const n = seen ? Math.round(v) : 0;
  return (
    <span ref={ref} className="tabular-nums">
      {format ? format(n) : n}
    </span>
  );
}
