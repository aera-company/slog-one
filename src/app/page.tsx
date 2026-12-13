import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { MeetingSessionProvider } from "@/components/meeting/MeetingSessionProvider";
import { PrintSummary } from "@/components/meeting/PrintSummary";
import { V2Header } from "@/components/v02/V2Header";
import { HeroFilm } from "@/components/v02/HeroFilm";
import { Challenge } from "@/components/v02/Challenge";
import { Solution } from "@/components/v02/Solution";
import { Journey } from "@/components/v02/Journey";
import { Roadmap } from "@/components/v02/Roadmap";
import { ClosingV2 } from "@/components/v02/ClosingV2";
import { DiscoveryDrawer } from "@/components/v02/Immersion";
import { FilmModal } from "@/components/v02/FilmModal";

const serif = Instrument_Serif({ variable: "--font-accent", subsets: ["latin"], weight: "400", style: ["italic"] });

export const metadata: Metadata = { title: "SLOG ONE · SLOG CLEAN SERVICES × AERA" };

/* SLOG ONE · EXECUTIVE EDITION (13/12/2026)
   Seis capítulos, cada um responde uma pergunta: o que é, qual o
   problema, como conecta, como é a jornada, o que entra em cada fase,
   como começamos. Discovery em área secundária (Project Discovery) e
   filme MEET ONE em player. Versão anterior na tag v04-pre-executive.
   A V01 segue em "/v01". */
export default function V02() {
  return (
    <MeetingSessionProvider>
      <div className={`v2 ${serif.variable}`}>
        <a href="#desafio" className="sr-only z-50 rounded-full bg-white px-4 py-2 text-[#202221] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Pular para o conteúdo
        </a>
        <V2Header />
        <main>
          <HeroFilm />
          <Challenge />
          <Solution />
          <Journey />
          <Roadmap />
          <ClosingV2 />
        </main>
        <FilmModal />
        <DiscoveryDrawer />
      </div>
      <PrintSummary />
    </MeetingSessionProvider>
  );
}
