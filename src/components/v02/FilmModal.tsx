"use client";

import { useEffect, useRef, useState } from "react";

/* Player do filme MEET ONE em tela cheia. Abre só por clique (nada toca
   sozinho); fechar pausa e volta ao início. Qualquer botão pode abrir
   disparando o evento FILM_EVENT. O personagem ONE vive só no filme. */
export const FILM_EVENT = "slog:open-film";
export const openFilm = () => window.dispatchEvent(new Event(FILM_EVENT));

export function FilmModal() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(FILM_EVENT, on);
    return () => window.removeEventListener(FILM_EVENT, on);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    const v = videoRef.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      v?.play().catch(() => {});
    }
    if (!open && d.open) d.close();
  }, [open]);

  const close = () => {
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
    setOpen(false);
  };

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-label="Filme MEET ONE"
      onClose={close}
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white outline-none backdrop:bg-[#05080f]/92 backdrop:backdrop-blur-md"
    >
      <div className="flex h-full flex-col items-center justify-center gap-5 p-4 md:p-10" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="flex w-full max-w-[1280px] items-center justify-between">
          <p className="v2-mono text-[11px] text-white/70">
            MEET ONE<span className="text-[#ff6000]">.</span> · filme conceito · 1 min 36 s
          </p>
          <button type="button" onClick={close} className="flex h-11 items-center gap-2 rounded-full border border-white/30 px-4 text-sm transition-colors hover:bg-white hover:text-[#071426]">
            Fechar <span aria-hidden>✕</span>
          </button>
        </div>
        <div className="w-full max-w-[1280px] overflow-hidden rounded-[18px] bg-black shadow-[0_40px_120px_-40px_rgba(8,44,156,.9)]">
          <video ref={videoRef} className="block aspect-video w-full" src={open ? "/media/film/meet-one.mp4" : undefined} poster="/media/film/meet-one-poster.webp" controls playsInline preload="none" />
        </div>
        <p className="v2-mono text-[11px] text-white/45">Conceito de plataforma · interfaces e dados demonstrativos</p>
      </div>
    </dialog>
  );
}
