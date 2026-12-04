"use client";

import type { ReactNode } from "react";
import { useInView } from "@/components/v02/motion";

/* Peças base da V02: acento tipográfico, cabeçalho de seção e marcadores. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="v2-accent">{children}</em>;
}

export function Marks({ className = "" }: { className?: string }) {
  // fio com cruzes nas pontas: assinatura de prancha técnica
  return (
    <div aria-hidden className={`relative h-px w-full bg-line ${className}`}>
      {["left-0", "right-0"].map((side) => (
        <span key={side} className={`absolute top-1/2 ${side} h-[9px] w-[9px] -translate-y-1/2`}>
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-line-strong" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-line-strong" />
        </span>
      ))}
    </div>
  );
}

export function SectionHead({
  n,
  label,
  title,
  lead,
  className = "",
  size = "lg",
}: {
  n: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
  /** "xl" para capítulos em que a tipografia é a composição */
  size?: "lg" | "xl";
}) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <header ref={ref} className={`flex flex-col gap-6 ${seen ? "is-in" : ""} ${className}`}>
      <p className="v3-fade v2-mono flex items-center gap-3 text-xs text-muted">
        <span className="text-foreground">{n}</span>
        <span aria-hidden className="h-px w-8 bg-line-strong" />
        {label}
      </p>
      <h2
        className={`v3-mask text-balance font-light tracking-[-0.04em] ${
          size === "xl" ? "max-w-[15ch] text-[clamp(2.6rem,6.6vw,6.6rem)] leading-[0.96]" : "max-w-[18ch] text-[clamp(2.2rem,4.9vw,4.5rem)] leading-[1]"
        }`}
        style={{ "--d": "0.08s" } as React.CSSProperties}
      >
        <span>{title}</span>
      </h2>
      {lead && (
        <p className="v3-fade max-w-[56ch] text-pretty text-lg leading-relaxed text-muted" style={{ "--d": "0.35s" } as React.CSSProperties}>
          {lead}
        </p>
      )}
    </header>
  );
}
