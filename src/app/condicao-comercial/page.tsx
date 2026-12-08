import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Instrument_Serif } from "next/font/google";
import { COMMERCIAL_COOKIE, hasAccess, isConfigured, readTerms } from "@/server/commercial";
import { UnlockForm } from "@/components/commercial/UnlockForm";
import { CommercialOffer } from "@/components/commercial/CommercialOffer";

const serif = Instrument_Serif({ variable: "--font-accent", subsets: ["latin"], weight: "400", style: ["italic"] });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Condição comercial · SLOG ONE",
  robots: { index: false, follow: false, nocache: true },
};

/* Página com senha. Sem a senha certa, nenhum valor chega ao navegador:
   os números vêm de variáveis de ambiente e só são renderizados aqui. */
export default async function CondicaoComercial() {
  const ok = hasAccess((await cookies()).get(COMMERCIAL_COOKIE)?.value);
  const terms = ok ? readTerms() : null;

  return (
    <div className={`v2 ${serif.variable}`}>
      {ok && terms ? <CommercialOffer terms={terms} /> : <UnlockForm available={isConfigured()} />}
    </div>
  );
}
