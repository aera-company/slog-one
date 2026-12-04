/* ============================================================
   CONCILIAÇÃO DEMO-0038 (operação encerrada, em medição) · fictício
   Contratado R$ 185.000 · executado estimável R$ 198.500 · medido R$ 179.200
   Diferença executado × medido = R$ 19.300
     = R$ 8.400 diárias (3 × 2.800) + R$ 6.900 volume (11,5 m³ × 600)
       + R$ 4.000 serviço adicional
   Valor estimável depende de elegibilidade contratual: divergência
   não é direito automático à cobrança (master §04).
   ============================================================ */

export type ReconItem = {
  id: string;
  description: string;
  unit: string;
  unitPrice: number;
  contracted: number;
  executed: number;
  measured: number;
  category: "diarias" | "volume" | "adicional" | "fixo";
  evidence: string;
  /** Item não previsto na proposta original. */
  unplanned?: boolean;
};

export const RECON_OPERATION = {
  id: "DEMO-0038",
  client: "Cliente Demo C",
  unit: "Terminal Demo Sul",
  service: "Limpeza de tanque 2",
  status: "Operação encerrada · boletim de medição em revisão",
};

export const RECON_ITEMS: ReconItem[] = [
  {
    id: "R-01",
    description: "Mobilização e desmobilização",
    unit: "vb",
    unitPrice: 20000,
    contracted: 1,
    executed: 1,
    measured: 1,
    category: "fixo",
    evidence: "OS dia 1 e dia 17",
  },
  {
    id: "R-02",
    description: "Limpeza de tanque · lama/borra por m³",
    unit: "m³",
    unitPrice: 600,
    contracted: 200,
    executed: 206.5,
    measured: 195,
    category: "volume",
    evidence: "Somatório das OSs diárias: 206,5 m³ removidos",
  },
  {
    id: "R-03",
    description: "Diárias de equipe (extensão de prazo)",
    unit: "diária",
    unitPrice: 2800,
    contracted: 15,
    executed: 17,
    measured: 14,
    category: "diarias",
    evidence: "OSs dias 15 a 17 · parada climática registrada no dia 9",
  },
  {
    id: "R-04",
    description: "Relatório técnico e certificado",
    unit: "vb",
    unitPrice: 3000,
    contracted: 1,
    executed: 1,
    measured: 1,
    category: "fixo",
    evidence: "Relatório emitido no encerramento",
  },
  {
    id: "R-05",
    description: "Desobstrução de linha de sucção (não prevista)",
    unit: "vb",
    unitPrice: 4000,
    contracted: 0,
    executed: 1,
    measured: 0,
    category: "adicional",
    evidence: "OS dia 11 · fotos e registro do supervisor",
    unplanned: true,
  },
];
