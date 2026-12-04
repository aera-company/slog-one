import type { DemoTab } from "../lib/scrollTo";

/* Sete oportunidades estratégicas (briefing V02 §05). Sem indicadores de ganho. */
export type Opportunity = {
  n: string;
  title: string;
  text: string;
  fronts: string;
  glyph: "bars" | "doc" | "arcs" | "timeline" | "seal" | "tag" | "prompt";
  tab: DemoTab;
};

export const OPPORTUNITIES: Opportunity[] = [
  { n: "01", title: "Controle de receita e rentabilidade", text: "Conferir o que foi executado com o que foi contratado e medido, item a item, antes do faturamento.", fronts: "Conferência de receita · Custos e margem", glyph: "bars", tab: "receita" },
  { n: "02", title: "Eficiência comercial", text: "Reunir tabelas, modalidades e histórico para elaborar propostas com rapidez e padrão.", fronts: "Propostas", glyph: "doc", tab: "propostas" },
  { n: "03", title: "Gestão de pessoas e mobilização", text: "Consultar disponibilidade, função e qualificações válidas no momento da demanda.", fronts: "Pessoas e escala", glyph: "arcs", tab: "pessoas" },
  { n: "04", title: "Inteligência operacional", text: "Acompanhar cada operação pelas ordens de serviço diárias, com equipe, volume e evidências.", fronts: "Operações e OS · Relatórios", glyph: "timeline", tab: "operacao" },
  { n: "05", title: "Compliance e gestão documental", text: "Manter treinamentos, procedimentos e certificados organizados, com aviso antes do vencimento.", fronts: "Treinamentos · Relatórios", glyph: "seal", tab: "pessoas" },
  { n: "06", title: "Gestão de ativos e recursos", text: "Registrar uso, localização e manutenção de cada equipamento, e o consumo de materiais.", fronts: "Equipamentos · Estoque e compras", glyph: "tag", tab: "ativos" },
  { n: "07", title: "Inteligência artificial aplicada ao negócio", text: "Consultar a operação em linguagem natural e receber rascunhos prontos para revisão.", fronts: "SLOG AI · etapa posterior", glyph: "prompt", tab: "assistente" },
];
