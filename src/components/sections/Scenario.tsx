import { PhotoBand } from "@/components/ui/Parallax";
import { SlogAI } from "@/components/sections/SlogAI";
import { MEDIA } from "@/content/media";

/* 05 · SÁBADO À NOITE · faixa de foto com parallax + cenário guiado */
export function Scenario() {
  return (
    <>
      {MEDIA.workerEditorial && (
        <PhotoBand src={MEDIA.workerEditorial} position="50% 22%">
          <p className="label-mono text-white/80">Sábado · 19h40</p>
          <p className="font-display mt-3 max-w-[16ch] text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.96] text-white">
            O cliente liga. Precisa de equipe para domingo.
          </p>
          <p className="mt-4 max-w-[46ch] text-lg text-white/85">
            Hoje isso vira uma rodada de telefonemas. Veja como ficaria com a informação na mão.
          </p>
        </PhotoBand>
      )}
      <SlogAI />
    </>
  );
}
