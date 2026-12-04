import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { notFound } from "next/navigation";
import { Board } from "@/components/direcao/Board";

const serif = Instrument_Serif({ variable: "--font-accent", subsets: ["latin"], weight: "400", style: ["italic"] });

export const metadata: Metadata = { title: "SLOG ONE V02 · prancha de direção" };

/* Prancha interna de direção criativa da V02. Não faz parte da apresentação
   e não é servida em produção. */
export default function Direcao() {
  if (process.env.VERCEL_ENV === "production") notFound();
  return (
    <div className={serif.variable}>
      <Board />
    </div>
  );
}
