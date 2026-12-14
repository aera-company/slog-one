"use client";

import { useRef, useState } from "react";
import { Accent, SectionHead } from "./ui";

/* Seção do filme MEET ONE (14/12). Nada toca sozinho: o vídeo só carrega
   e começa no clique. O personagem ONE vive só dentro do filme. */
export function FilmSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
  };

  return (
    <section id="filme" aria-labelledby="filme-title" className="theme-white bg-background text-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          n="08"
          size="xl"
          label="Filme"
          title={
            <span id="filme-title">
              O SLOG ONE em <Accent>um minuto e meio</Accent>.
            </span>
          }
          lead="O filme mostra como o sistema organiza a operação da SLOG CLEAN, do escritório ao campo."
        />

        <div className="v2-shadow relative mt-14 overflow-hidden rounded-[24px] bg-[#071426]">
          <video
            ref={videoRef}
            className="block aspect-video w-full bg-black"
            src={started ? "/media/film/meet-one.mp4" : undefined}
            poster="/media/film/meet-one-poster.webp"
            controls={started}
            playsInline
            preload="none"
            aria-label="Filme MEET ONE, 1 minuto e 36 segundos"
          />
          {!started && (
            <button
              type="button"
              onClick={play}
              aria-label="Assistir ao filme MEET ONE"
              className="group absolute inset-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[#071426]/80 via-[#071426]/10 to-transparent p-5 text-left text-white md:p-10"
            >
              <span className="flex flex-col gap-2">
                <span className="v2-mono hidden text-[11px] text-white/70 md:block">
                  MEET ONE<span className="text-[#ff6000]">.</span> · filme conceito · 1 min 36 s
                </span>
                <span className="text-[clamp(1.4rem,3vw,2.6rem)] font-light leading-none tracking-[-0.03em]">Assistir ao filme</span>
              </span>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#ff6000] transition-transform duration-300 group-hover:scale-110 md:h-24 md:w-24">
                <svg viewBox="0 0 24 24" aria-hidden className="ml-1 h-6 w-6 fill-white md:h-8 md:w-8">
                  <path d="M7 4.5v15l13-7.5z" />
                </svg>
              </span>
            </button>
          )}
        </div>
        <p className="v2-mono mt-4 text-[11px] text-muted">Conceito de plataforma · interfaces e dados demonstrativos</p>
      </div>
    </section>
  );
}
