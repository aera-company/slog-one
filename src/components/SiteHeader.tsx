"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CHAPTERS } from "@/content/chapters";

/* Navegação discreta: wordmark, atalhos para Demonstração e Discovery,
   e índice de capítulos em <dialog> nativo (foco e Esc gerenciados pelo browser). */
export function SiteHeader() {
  const [active, setActive] = useState<string>("inicio");
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const current = CHAPTERS.find((c) => c.id === active) ?? CHAPTERS[0];

  const close = () => dialogRef.current?.close();

  return (
    <header data-site-header className="theme-white fixed inset-x-0 top-0 z-40 border-b border-line bg-white/95 text-foreground">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-4 px-4 md:px-8">
        <a href="#inicio" className="flex items-center gap-3" aria-label="SLOG ONE, voltar ao início">
          <Image src="/brand/slog-symbol-color.svg" alt="" width={26} height={26} priority />
          <span aria-hidden className="h-5 w-px bg-line-strong" />
          <span className="font-display text-[15px] italic">
            <span className="text-slog-blue">SLOG</span> <span className="text-slog-orange">ONE</span>
          </span>
        </a>
        <span className="label-mono hidden text-muted lg:inline" aria-live="polite">
          {current.n} · {current.title}
        </span>
        <nav aria-label="Atalhos" className="ml-auto flex items-center gap-1">
          <a href="#demonstracao" className="hidden min-h-11 items-center rounded-md px-3 text-sm text-muted hover:text-foreground sm:inline-flex">
            Demonstração
          </a>
          <a href="#discovery" className="hidden min-h-11 items-center rounded-md px-3 text-sm text-muted hover:text-foreground sm:inline-flex">
            Discovery
          </a>
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line-strong px-3 text-sm hover:bg-surface-2"
            aria-haspopup="dialog"
          >
            <span aria-hidden className="flex flex-col gap-[3px]">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-3 bg-current" />
            </span>
            Seções
          </button>
        </nav>
      </div>

      <dialog
        data-lenis-prevent
        ref={dialogRef}
        aria-label="Seções da apresentação"
        className="theme-white m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white p-0 text-foreground"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        <div className="flex h-full flex-col border-l border-line">
          <div className="flex h-14 items-center justify-between border-b border-line px-5">
            <span className="label-mono text-muted">{CHAPTERS.length} seções</span>
            <button type="button" onClick={close} className="min-h-11 rounded-md px-3 text-sm text-muted hover:text-foreground">
              Fechar
            </button>
          </div>
          <ol className="flex-1 overflow-y-auto px-2 py-3">
            {CHAPTERS.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  onClick={close}
                  aria-current={c.id === active ? "location" : undefined}
                  className={`flex min-h-12 items-baseline gap-4 rounded-md px-3 py-2 hover:bg-surface-2 ${
                    c.id === active ? "bg-surface-2" : ""
                  }`}
                >
                  <span className="label-mono w-6 text-accent-text">{c.n}</span>
                  <span className="text-[17px] font-medium">{c.title}</span>
                </a>
              </li>
            ))}
          </ol>
          <p className="border-t border-line px-5 py-4 text-xs leading-relaxed text-muted">
            Protótipo de apresentação. Dados de demonstração fictícios. Os registros do discovery ficam neste navegador.
          </p>
        </div>
      </dialog>
    </header>
  );
}
