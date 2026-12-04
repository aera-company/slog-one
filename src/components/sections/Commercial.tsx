import { ProposalGenerator } from "@/components/demo/ProposalGenerator";

/* 07 · COMMERCIAL INTELLIGENCE */
export function Commercial() {
  return (
    <>
      <ProposalGenerator idPrefix="pg" />
      <div className="mt-10 grid gap-4 text-sm text-muted md:grid-cols-3">
        <p>
          <strong className="block text-foreground">Por m³</strong>
          Volume medido, por tipo de resíduo. A capacidade nominal do tanque não é volume cobrável.
        </p>
        <p>
          <strong className="block text-foreground">Diária</strong>
          Profissionais × dias, por função. Standby, parada climática e extensão: regras a validar por contrato.
        </p>
        <p>
          <strong className="block text-foreground">Lump sum</strong>
          Preço global arredondado, com composição interna de referência para conferência da margem.
        </p>
      </div>
    </>
  );
}
