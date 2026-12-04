import type { ReactNode } from "react";
import { chapter, type ChapterId } from "@/content/chapters";

type Theme = "light" | "white" | "blue" | "orange";

type Props = {
  id: ChapterId;
  theme?: Theme;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
  aside?: ReactNode;
  wide?: boolean;
};

/* Moldura de seção: número, título em display e uma linha de apoio. */
export function Chapter({ id, theme = "light", title, lead, children, className = "", aside, wide }: Props) {
  const c = chapter(id);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`theme-${theme} relative bg-background text-foreground ${className}`}>
      <div className={`relative mx-auto px-5 py-20 md:px-10 md:py-28 ${wide ? "max-w-[1440px]" : "max-w-[1240px]"}`}>
        <header className="flex flex-col gap-5">
          <span className="label-mono flex items-center gap-3 text-muted">
            <span className="text-accent-text">{c.n}</span>
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            {c.title}
          </span>
          <h2 id={`${id}-title`} className="font-display max-w-[16ch] text-balance text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.98]">
            {title}
          </h2>
          {lead && <p className="max-w-[56ch] text-pretty text-lg leading-relaxed text-muted">{lead}</p>}
          {aside}
        </header>
        {children && <div className="mt-10 md:mt-14">{children}</div>}
      </div>
    </section>
  );
}
