import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { HeroFilm } from "@/components/v02/HeroFilm";

const serif = Instrument_Serif({ variable: "--font-accent", subsets: ["latin"], weight: "400", style: ["italic"] });

export const metadata: Metadata = { title: "SLOG ONE V02 · hero" };

/* Prévia da V02 em construção. Por enquanto, só a hero cinematográfica. */
export default function V02() {
  return (
    <main className={serif.variable} style={{ background: "#F5F5F2", color: "#202221" }}>
      <HeroFilm />
      <section id="oportunidades" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10">
        <p className="text-xs text-[#6B6F6C]" style={{ fontFamily: "var(--font-geist-mono)" }}>
          01 · Oportunidades estratégicas
        </p>
        <h2 className="mt-5 max-w-[18ch] text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[1] tracking-[-0.035em]">
          Onde a tecnologia pode gerar <em style={{ fontFamily: "var(--font-accent)", fontStyle: "italic" }}>valor</em> para a SLOG CLEAN.
        </h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-[#6B6F6C]">
          Próximas seções em construção. Esta página mostra a hero da V02 no contexto de rolagem.
        </p>
        <div className="h-[60vh]" />
      </section>
    </main>
  );
}
