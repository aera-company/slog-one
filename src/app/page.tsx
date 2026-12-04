import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/sections/Hero";
import { Pains } from "@/components/sections/Pains";
import { System } from "@/components/sections/System";
import { Demo } from "@/components/sections/Demo";
import { Scenario } from "@/components/sections/Scenario";
import { Stages } from "@/components/sections/Stages";
import { DiscoveryHub } from "@/components/sections/DiscoveryHub";
import { Closing } from "@/components/sections/Closing";
import { MeetingSessionProvider } from "@/components/meeting/MeetingSessionProvider";
import { PrintSummary } from "@/components/meeting/PrintSummary";

/* SLOG ONE · apresentação de discovery em 8 seções. */
export default function Home() {
  return (
    <MeetingSessionProvider>
      <a href="#dores" className="sr-only z-50 rounded-md bg-white px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Pains />
        <System />
        <Demo />
        <Scenario />
        <Stages />
        <DiscoveryHub />
        <Closing />
      </main>
      <PrintSummary />
    </MeetingSessionProvider>
  );
}
