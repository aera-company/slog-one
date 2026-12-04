"use client";

import { useEffect, useRef, useState } from "react";
import { SymbolStage } from "@/components/v02/SymbolStage";

/* Protótipo da animação assinatura na prancha: mesmo palco da landing,
   com controle deslizante e reprodução automática. */
export function SignatureProto() {
  const [p, setP] = useState(0);
  const [playing, setPlaying] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setP((v) => {
        const n = v + dt / 7;
        if (n >= 1) {
          setPlaying(false);
          return 1;
        }
        return n;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing]);

  return (
    <div className="overflow-hidden rounded-[24px] bg-[#202221] text-[#f5f5f2]">
      <SymbolStage p={p} className="block h-auto w-full" />
      <div className="flex flex-wrap items-center gap-4 border-t border-white/10 px-5 py-4">
        <button
          type="button"
          onClick={() => {
            if (p >= 1) setP(0);
            setPlaying((v) => !v);
          }}
          className="min-h-11 rounded-full bg-[#f5f5f2] px-5 text-sm font-medium text-[#202221]"
        >
          {playing ? "Pausar" : p >= 1 ? "Rever" : "Reproduzir"}
        </button>
        <label className="flex flex-1 items-center gap-3 text-sm text-white/70">
          <span className="whitespace-nowrap">Progresso do scroll</span>
          <input
            type="range"
            min={0}
            max={1000}
            value={Math.round(p * 1000)}
            onChange={(e) => {
              setPlaying(false);
              setP(Number(e.target.value) / 1000);
            }}
            className="w-full accent-[#ff5c00]"
          />
          <span className="w-10 tabular-nums">{Math.round(p * 100)}%</span>
        </label>
      </div>
    </div>
  );
}
