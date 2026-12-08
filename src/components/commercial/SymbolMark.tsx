import { SYMBOL_PIECES, SYMBOL_VIEWBOX } from "@/content/symbol";

/* Símbolo oficial SLOG CLEAN (geometria sem alteração). mono = tudo branco. */
export function SymbolMark({ mono = false }: { mono?: boolean }) {
  const orange = mono ? "#ffffff" : "#ff6000";
  const blue = mono ? "#ffffff" : "#ffffff";
  return (
    <svg viewBox={SYMBOL_VIEWBOX} aria-hidden className="h-full w-full">
      <path d={SYMBOL_PIECES.orangeBody} fill={orange} />
      <path d={SYMBOL_PIECES.orangeArc} fill={orange} />
      <path d={SYMBOL_PIECES.blueBody} fill={blue} />
      <path d={SYMBOL_PIECES.blueArc} fill={blue} />
    </svg>
  );
}
