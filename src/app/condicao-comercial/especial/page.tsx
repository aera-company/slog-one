import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Instrument_Serif } from "next/font/google";
import { COMMERCIAL_COOKIE, COMMERCIAL_PATH, hasAccess, readTerms } from "@/server/commercial";
import { SpecialOffer } from "@/components/commercial/SpecialOffer";

const serif = Instrument_Serif({ variable: "--font-accent", subsets: ["latin"], weight: "400", style: ["italic"] });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Condição especial · SLOG ONE",
  robots: { index: false, follow: false, nocache: true },
};

/* Condição especial: mesma senha da condição comercial. Sem acesso, volta
   para a tela de senha; nenhum valor sai do servidor antes disso. */
export default async function CondicaoEspecial() {
  const ok = hasAccess((await cookies()).get(COMMERCIAL_COOKIE)?.value);
  const terms = ok ? readTerms() : null;
  if (!ok || !terms) redirect(COMMERCIAL_PATH);

  return (
    <div className={`v2 ${serif.variable}`}>
      <SpecialOffer terms={terms} />
    </div>
  );
}
