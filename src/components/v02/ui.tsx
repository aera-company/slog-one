import type { ReactNode } from "react";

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
}: {
  n: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <header className={`flex flex-col gap-6 ${className}`}>
      <p className="v2-mono flex items-center gap-3 text-xs text-muted">
        <span className="text-foreground">{n}</span>
        <span aria-hidden className="h-px w-8 bg-line-strong" />
        {label}
      </p>
      <h2 className="max-w-[18ch] text-balance text-[clamp(2.2rem,4.9vw,4.5rem)] font-light leading-[1] tracking-[-0.035em]">{title}</h2>
      {lead && <p className="max-w-[56ch] text-pretty text-lg leading-relaxed text-muted">{lead}</p>}
    </header>
  );
}
