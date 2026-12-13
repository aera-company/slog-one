"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { openDiscovery } from "@/components/v02/Immersion";

/* Barra de navegação (Executive Edition): seis capítulos e um acesso
   discreto ao Project Discovery. Fica fora de cena nas seções imersivas
   (data-v2-immersive) e aparece no restante. */
const LINKS = [
  { id: "desafio", label: "Desafio" },
  { id: "solucao", label: "Solução" },
  { id: "operacao", label: "Operação" },
  { id: "roadmap", label: "Roadmap" },
  { id: "proximos-passos", label: "Próximos passos" },
];

export function V2Header() {
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const read = () => {
      raf = 0;
      const line = 60;
      const hidden = Array.from(document.querySelectorAll<HTMLElement>("[data-v2-immersive]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= line && r.bottom > line;
      });
      setShown(!hidden && window.scrollY > 200);
      const mid = window.innerHeight * 0.4;
      let cur = "";
      for (const s of sections) if (s.getBoundingClientRect().top <= mid) cur = s.id;
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const visible = shown || open;
  const current = LINKS.find((l) => l.id === active);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 transition-[translate,opacity] duration-300 ${visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"}`}
      inert={!visible}
    >
      <div className="border-b border-[rgba(22,27,34,.12)] bg-[#f4f5f6]/90 text-[#161b22] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-6 px-5 md:px-10">
          <a href="#inicio" className="flex shrink-0 items-center gap-3" aria-label="SLOG ONE, voltar ao início">
            <Image src="/brand/slog-symbol-color.svg" alt="" width={24} height={24} />
            <span className="text-[15px] font-medium tracking-[-0.02em]">SLOG ONE</span>
          </a>

          <nav aria-label="Seções" className="ml-auto hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => {
              const on = l.id === active;
              return (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`relative flex h-11 items-center rounded-full px-3 text-[13px] transition-colors ${on ? "text-[#161b22]" : "text-[#636b75] hover:text-[#161b22]"}`}
                >
                  {l.label}
                  <span aria-hidden className={`absolute inset-x-3 bottom-[7px] h-px origin-left bg-[#ff6000] transition-transform duration-300 ${on ? "scale-x-100" : "scale-x-0"}`} />
                </a>
              );
            })}
            <button type="button" onClick={openDiscovery} className="v2-mono ml-3 flex h-9 items-center rounded-full border border-[rgba(22,27,34,.2)] px-3 text-[11px] text-[#636b75] transition-colors hover:bg-[#161b22] hover:text-white">
              Project Discovery
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="v2-menu"
            className="ml-auto flex h-11 items-center gap-3 rounded-full border border-[rgba(22,27,34,.2)] px-4 text-[13px] lg:hidden"
          >
            {current ? current.label : "Seções"}
            <span aria-hidden className="flex flex-col gap-[3px]">
              <span className={`block h-px w-4 bg-current transition-transform ${open ? "translate-y-[2px] rotate-45" : ""}`} />
              <span className={`block h-px w-4 bg-current transition-transform ${open ? "-translate-y-[2px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        {open && (
          <nav id="v2-menu" aria-label="Seções" className="v2-panel-in border-t border-[rgba(22,27,34,.12)] px-5 py-3 lg:hidden">
            <ul className="flex flex-col">
              {LINKS.map((l, i) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={() => setOpen(false)} className="flex min-h-12 items-center gap-4 border-b border-[rgba(22,27,34,.08)] text-[17px]">
                    <span className="v2-mono text-[11px] text-[#636b75]">{String(i + 1).padStart(2, "0")}</span>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openDiscovery();
                  }}
                  className="v2-mono flex min-h-12 w-full items-center text-[12px] text-[#636b75]"
                >
                  Project Discovery
                </button>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
