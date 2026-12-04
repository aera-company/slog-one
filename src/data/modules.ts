import type { IconName } from "../components/ui/Icon";
import type { DemoTab } from "../lib/scrollTo";

/* Frentes do sistema. Fases são sugestões a validar no discovery. */
export type ModuleInfo = {
  id: string;
  icon: IconName;
  name: string;
  what: string;
  limit: string;
  phase: "Etapa 1" | "Etapa 2" | "Etapa 3" | "Etapa 4";
  tab?: DemoTab;
};

export const MODULES: ModuleInfo[] = [
  { id: "propostas", icon: "propostas", name: "Propostas", what: "Preço por cliente, m³, diária ou lump sum, com versões e histórico.", limit: "Revisão e envio continuam com o comercial.", phase: "Etapa 1", tab: "propostas" },
  { id: "pessoas", icon: "pessoas", name: "Pessoas e escala", what: "Quem está onde, quem está disponível e quem atende os requisitos.", limit: "Liberar a mobilização é decisão de uma pessoa responsável.", phase: "Etapa 1", tab: "pessoas" },
  { id: "operacoes", icon: "operacao", name: "Operações e OS", what: "Cada operação reúne as OS diárias, com equipe, horários, volume e fotos.", limit: "Uso de celular em campo depende de área liberada e sinal.", phase: "Etapa 1", tab: "operacao" },
  { id: "documentos", icon: "documentos", name: "Relatórios", what: "Relatório técnico, antes e depois e certificados no modelo da empresa.", limit: "Modelos seguem o padrão aprovado pela SLOG e pelo cliente.", phase: "Etapa 1", tab: "operacao" },
  { id: "receita", icon: "receita", name: "Conferência de receita", what: "O executado cruzado com o contratado e o medido, item a item.", limit: "Diferença não é cobrança automática: depende do contrato.", phase: "Etapa 1", tab: "receita" },
  { id: "treinamentos", icon: "treinamentos", name: "Treinamentos", what: "Matriz por função, validade e aviso antes de vencer.", limit: "PT, APR e procedimentos são rascunhos; QHSE revisa e libera.", phase: "Etapa 1", tab: "pessoas" },
  { id: "ativos", icon: "ativos", name: "Equipamentos", what: "TAG, saída e retorno, horas de uso e manutenção preventiva.", limit: "Valores e frequências vêm do inventário real.", phase: "Etapa 2", tab: "ativos" },
  { id: "suprimentos", icon: "suprimentos", name: "Estoque e compras", what: "Estoque mínimo, consumo por operação e histórico de fornecedores.", limit: "O sistema de compras atual não é substituído.", phase: "Etapa 2" },
  { id: "financeiro", icon: "financeiro", name: "Custos e margem", what: "Custo orçado e realizado por operação, contas e benefícios.", limit: "Só com sistemas e permissões levantados no discovery.", phase: "Etapa 3" },
  { id: "ia", icon: "ia", name: "SLOG AI", what: "Perguntar sobre a operação e receber rascunhos prontos para revisar.", limit: "Nenhuma ação crítica sem revisão humana.", phase: "Etapa 4" },
];
