"use client";

import { useEffect, useRef, useState } from "react";
import { SYMBOL_PIECES, type SymbolPiece } from "@/content/symbol";

/* Protótipo da animação assinatura (V02): as quatro peças do símbolo oficial
   convergem e formam a marca. Dirigido por um valor de progresso 0..1, que na
   landing virá do scroll. Aqui: controle deslizante e reprodução automática. */

type Spec = { id: SymbolPiece; label: string; cx: number; cy: number; dx: number; dy: number; rot: number; start: number; color: string; lx: number; ly: number };

const PIECES: Spec[] = [
  { id: "blueBody", label: "Processos", cx: 1157, cy: 752, dx: 430, dy: 90, rot: 38, start: 0.12, color: "#002dc3", lx: 1640, ly: 860 },
  { id: "orangeArc", label: "Pessoas", cx: 1038, cy: 542, dx: 300, dy: -250, rot: 64, start: 0.24, color: "#ff5c00", lx: 1390, ly: 300 },
  { id: "orangeBody", label: "Informações", cx: 877, cy: 742, dx: -440, dy: -70, rot: -42, start: 0.36, color: "#ff5c00", lx: 250, ly: 660 },
  { id: "blueArc", label: "Operações", cx: 962, cy: 948, dx: -270, dy: 290, rot: -72, start: 0.48, color: "#002dc3", lx: 560, ly: 1250 },
];

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const DUR = 0.22;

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
        const n = v + dt / 7; // 7 s de ponta a ponta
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

  const colorT = clamp((p - 0.76) / 0.08);
  const dockT = ease(clamp((p - 0.9) / 0.1));
  const joined = p >= 0.7;
  const active = PIECES.findLast((s) => p >= s.start)?.id;
  // encaixe no canto: reduz e desloca o conjunto
  const scale = 1 - 0.74 * dockT;
  const gx = (330 - 1005) * dockT;
  const gy = (330 - 748) * dockT;

  return (
    <div className="overflow-hidden rounded-[24px] bg-[#202221] text-[#f5f5f2]">
      <svg viewBox="140 160 1730 1180" className="block h-auto w-full" role="img" aria-label="Protótipo: as quatro peças do símbolo SLOG CLEAN se unem">
        {/* moldura e marcadores */}
        <rect x="180" y="200" width="1650" height="1100" fill="none" stroke="#f5f5f2" strokeOpacity="0.12" />
        {[
          [180, 200],
          [1830, 200],
          [180, 1300],
          [1830, 1300],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x - 10} ${y}H${x + 10}M${x} ${y - 10}V${y + 10}`} stroke="#f5f5f2" strokeOpacity="0.5" />
        ))}

        {/* janela do sistema, que se desenha no fim */}
        <g opacity={dockT}>
          <rect x="240" y="250" width="1530" height="1000" rx="28" fill="#e7e7e3" />
          <line x1="240" y1="410" x2="1770" y2="410" stroke="#c5c7c5" />
          <text x="470" y="345" fontSize="46" fill="#202221" fontWeight="400">
            SLOG ONE
          </text>
          {["Demanda", "Proposta", "Operação", "OS", "Relatório", "Medição", "Faturamento"].map((s, i) => (
            <g key={s}>
              <circle cx={380 + i * 205} cy={760} r="10" fill={i === 2 || i === 3 ? "var(--signal)" : "#202221"} />
              {i < 6 && <line x1={392 + i * 205} y1={760} x2={573 + i * 205} y2={760} stroke="#202221" strokeOpacity="0.35" />}
              <text x={380 + i * 205} y={820} fontSize="26" textAnchor="middle" fill="#6b6f6c">
                {s}
              </text>
            </g>
          ))}
        </g>

        {/* fios das peças até o centro e rótulos */}
        {PIECES.map((s) => {
          const t = ease(clamp((p - s.start) / DUR));
          const on = active === s.id && !joined;
          const labelOpacity = joined ? 0 : p < 0.08 ? 0.75 : on ? 1 : 0.3;
          return (
            <g key={`l-${s.id}`} opacity={1 - dockT}>
              <line x1={s.lx} y1={s.ly - 14} x2={s.cx + s.dx * (1 - t)} y2={s.cy + s.dy * (1 - t)} stroke="#f5f5f2" strokeOpacity={0.18 * (1 - t)} />
              <text
                x={s.lx}
                y={s.ly}
                textAnchor="middle"
                fontSize="30"
                fill="#f5f5f2"
                opacity={labelOpacity}
                style={{ fontFamily: "var(--font-geist-mono)", transition: "opacity .3s" }}
              >
                {s.label}
              </text>
            </g>
          );
        })}

        {/* o símbolo */}
        <g transform={`translate(${gx} ${gy}) translate(1005 748) scale(${scale}) translate(-1005 -748)`}>
          {/* linhas de construção, visíveis no instante da cor */}
          <g opacity={colorT * (1 - dockT) * 0.5} stroke="#f5f5f2" fill="none">
            <circle cx="1005" cy="748" r="345" strokeDasharray="4 8" />
            <path d="M1005 360V1140M620 748H1390M735 478L1275 1018M1275 478L735 1018" strokeOpacity="0.5" />
          </g>
          {PIECES.map((s) => {
            const t = ease(clamp((p - s.start) / DUR));
            const k = 1 - t;
            const fill = colorT > 0 || dockT > 0 ? s.color : "#f5f5f2";
            return (
              <path
                key={s.id}
                d={SYMBOL_PIECES[s.id]}
                fill={fill}
                fillOpacity={0.55 + 0.45 * t}
                transform={`translate(${s.dx * k} ${s.dy * k}) rotate(${s.rot * k} ${s.cx} ${s.cy})`}
                style={{ transition: "fill .4s" }}
              />
            );
          })}
        </g>

        <text x="1005" y="1215" textAnchor="middle" fontSize="40" fill="#f5f5f2" opacity={joined ? 1 - dockT : 0} style={{ transition: "opacity .4s" }}>
          Conectados em uma única plataforma.
        </text>
      </svg>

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
            className="w-full accent-[var(--signal)]"
          />
          <span className="w-10 tabular-nums">{Math.round(p * 100)}%</span>
        </label>
      </div>
    </div>
  );
}
