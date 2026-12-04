/* ============================================================
   PhotoSlot · espaço de fotografia pendente (ASSET_MANIFEST.md)
   Em vez de foto falsa, um desenho técnico de linha identifica o
   assunto e o arquivo esperado. Quando o asset aprovado chegar em
   /public/media, basta passar `src`.
   ============================================================ */

import Image from "next/image";

type Subject = "fpso" | "tank" | "pump" | "worker" | "detail";

type Props = {
  subject: Subject;
  asset: string; // nome do arquivo no manifest
  ratio: string; // "16/9", "4/5"...
  caption: string;
  src?: string;
  alt?: string;
  className?: string;
};

export function PhotoSlot({ subject, asset, ratio, caption, src, alt, className = "" }: Props) {
  if (src) {
    return (
      <figure className={`relative overflow-hidden rounded-lg ${className}`} style={{ aspectRatio: ratio }}>
        <Image src={src} alt={alt ?? caption} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        <figcaption className="label-mono absolute bottom-2 right-2 rounded-sm bg-ink/70 px-2 py-1 text-[10px] text-[#c9d1d9]">
          Imagem ilustrativa
        </figcaption>
      </figure>
    );
  }
  return (
    <figure
      className={`theme-dark relative overflow-hidden rounded-lg border border-line bg-ink ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <div aria-hidden className="blueprint-grid absolute inset-0 opacity-60" />
      <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full p-6 text-titanium">
        <Drawing subject={subject} />
      </svg>
      <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 bg-gradient-to-t from-ink via-ink/80 to-transparent p-4 pt-10">
        <span className="text-sm text-[#eef1f4]">{caption}</span>
        <span className="label-mono text-[#a3aeba]">Fotografia pendente · {asset}</span>
      </figcaption>
    </figure>
  );
}

function Drawing({ subject }: { subject: Subject }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, vectorEffect: "non-scaling-stroke" as const };
  const o = { ...s, stroke: "var(--slog-orange)" };
  switch (subject) {
    case "tank":
      // interior de tanque em perspectiva com ponto de fuga central
      return (
        <g>
          <rect x="40" y="30" width="320" height="220" {...s} />
          <rect x="160" y="105" width="80" height="70" {...s} />
          {[
            [40, 30, 160, 105],
            [360, 30, 240, 105],
            [40, 250, 160, 175],
            [360, 250, 240, 175],
          ].map(([a, b, c, d], i) => (
            <line key={i} x1={a} y1={b} x2={c} y2={d} {...s} />
          ))}
          {[0.25, 0.5, 0.75].map((t) => (
            <rect
              key={t}
              x={40 + 120 * t}
              y={30 + 75 * t}
              width={320 - 240 * t}
              height={220 - 150 * t}
              {...s}
              strokeOpacity={0.45}
            />
          ))}
          <line x1="200" y1="105" x2="200" y2="70" {...o} />
          <circle cx="200" cy="64" r="6" {...o} />
        </g>
      );
    case "pump":
      return (
        <g>
          <rect x="70" y="140" width="260" height="90" rx="6" {...s} />
          <circle cx="140" cy="185" r="32" {...s} />
          <circle cx="140" cy="185" r="12" {...o} />
          <rect x="200" y="160" width="100" height="50" {...s} />
          <path d="M300 185 H360 V120 H380" {...s} />
          <circle cx="245" cy="110" r="22" {...s} />
          <line x1="245" y1="110" x2="258" y2="98" {...o} />
          <line x1="245" y1="132" x2="245" y2="160" {...s} />
          <line x1="60" y1="240" x2="340" y2="240" {...s} strokeOpacity={0.5} />
        </g>
      );
    case "worker":
      // operador com capacete e EPI, só contorno (sem retrato de pessoa real)
      return (
        <g>
          <path d="M160 120 Q200 70 240 120 Z" {...o} />
          <line x1="150" y1="122" x2="250" y2="122" {...o} />
          <circle cx="200" cy="145" r="22" {...s} />
          <path d="M130 260 Q135 185 200 178 Q265 185 270 260" {...s} />
          <line x1="185" y1="190" x2="185" y2="260" {...o} />
          <line x1="215" y1="190" x2="215" y2="260" {...o} />
          <path d="M60 260 V60 M60 100 H110 M60 160 H100" {...s} strokeOpacity={0.45} />
          <path d="M340 260 V40 M300 80 H340 M310 140 H340" {...s} strokeOpacity={0.45} />
        </g>
      );
    case "detail":
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={120 + i * 40} cy="150" r={16} {...s} />
          ))}
          <rect x="90" y="110" width="220" height="80" rx="40" {...s} />
          <path d="M40 150 H90 M310 150 H360" {...o} />
          <line x1="90" y1="215" x2="310" y2="215" {...s} strokeOpacity={0.6} />
          <line x1="90" y1="208" x2="90" y2="222" {...s} />
          <line x1="310" y1="208" x2="310" y2="222" {...s} />
        </g>
      );
    case "fpso":
    default:
      return (
        <g>
          <path d="M30 200 L60 235 H340 L372 200 Z" {...s} />
          <path d="M70 200 V170 H130 V200 M140 200 V150 H170 V200 M190 200 V160 H260 V200 M280 200 V140 H330 V200" {...s} />
          <path d="M300 140 V80 M300 90 L330 140" {...s} />
          <line x1="20" y1="250" x2="380" y2="250" {...s} strokeOpacity={0.4} />
          <line x1="20" y1="262" x2="380" y2="262" {...s} strokeOpacity={0.25} />
          <rect x="190" y="210" width="40" height="18" {...o} />
        </g>
      );
  }
}
