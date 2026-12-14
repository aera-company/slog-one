import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { MeetingSessionProvider } from "@/components/meeting/MeetingSessionProvider";
import { PrintSummary } from "@/components/meeting/PrintSummary";
import { V2Header } from "@/components/v02/V2Header";
import { HeroFilm } from "@/components/v02/HeroFilm";
import { Opportunities } from "@/components/v02/Opportunities";
import { Signature } from "@/components/v02/Signature";
import { SystemV2 } from "@/components/v02/SystemV2";
import { Integrity } from "@/components/v02/Integrity";
import { DemoV2 } from "@/components/v02/DemoV2";
import { Simulation } from "@/components/v02/Simulation";
import { Implementation } from "@/components/v02/Implementation";
import { Immersion } from "@/components/v02/Immersion";
import { FilmSection } from "@/components/v02/FilmSection";
import { ClosingV2 } from "@/components/v02/ClosingV2";
import { CreativeBreak01 } from "@/components/v02/CreativeBreak01";
import { CreativeBreak02 } from "@/components/v02/CreativeBreak02";

const serif = Instrument_Serif({ variable: "--font-accent", subsets: ["latin"], weight: "400", style: ["italic"] });

export const metadata: Metadata = { title: "SLOG ONE · SLOG CLEAN SERVICES × AERA" };

/* SLOG ONE V4 (08/12) · conteúdo alinhado à reunião com o time, ao PDF de
   processos e à leitura das planilhas: etapas com Equipe primeiro, bloco de
   integridade, simulação com fila e WhatsApp. Visual da V3 preservado.
   V3 · Creative Director's Cut (sobre a arquitetura da V02).
   Ritmo cromático SLOG CLEAN, dois creative breaks e demonstrações refinadas.
   Base: Soft Industrial Intelligence.
   Hero em filme, oportunidades, animação assinatura, sistema, demonstração,
   simulação, implementação, imersão e encerramento. A V01 segue em "/v01". */
export default function V02() {
  return (
    <MeetingSessionProvider>
      <div className={`v2 ${serif.variable}`}>
        <a href="#oportunidades" className="sr-only z-50 rounded-full bg-white px-4 py-2 text-[#202221] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Pular para o conteúdo
        </a>
        <V2Header />
        <main>
          <HeroFilm />
          <Opportunities />
          <CreativeBreak01 />
          <Signature />
          <SystemV2 />
          <Integrity />
          <DemoV2 />
          <Simulation />
          <CreativeBreak02 />
          <Implementation />
          <Immersion />
          <FilmSection />
          <ClosingV2 />
        </main>
      </div>
      <PrintSummary />
    </MeetingSessionProvider>
  );
}
