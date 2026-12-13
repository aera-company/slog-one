/* ============================================================
   DISCOVERY (master §07) e DATA ROOM (master §08)
   Lista integral, sem redução. IDs estáveis: não renumerar.
   Interlocutores citados na reunião: atribuições a confirmar.
   ============================================================ */

export type Department = {
  id: string;
  code: string;
  name: string;
  interlocutors: string;
};

export type DiscoveryQuestion = { id: string; dept: string; text: string };
export type DataRoomItem = { id: string; text: string };

export const DEPARTMENTS: Department[] = [
  { id: "comercial", code: "07.1", name: "Comercial", interlocutors: "Felipe" },
  { id: "operacoes", code: "07.2", name: "Operações", interlocutors: "Pedro (coordenação) e supervisores" },
  { id: "pessoas", code: "07.3", name: "Pessoas e mobilização", interlocutors: "Anderson, Jhony e RH" },
  { id: "ativos", code: "07.4", name: "Ativos, compras e estoque", interlocutors: "Pedro e responsáveis" },
  { id: "financeiro", code: "07.5", name: "Medição e financeiro", interlocutors: "Andrea e Alberto" },
  { id: "qhse", code: "07.6", name: "QHSE e documentação", interlocutors: "QHSE" },
  { id: "diretoria", code: "07.7", name: "Diretoria e TI", interlocutors: "Alberto e diretoria" },
];

export const DISCOVERY_QUESTIONS: DiscoveryQuestion[] = [
  // 07.1 Comercial
  { id: "COM-01", dept: "comercial", text: "Como chega a demanda e quais canais são usados?" },
  { id: "COM-02", dept: "comercial", text: "Demonstrar o Forms e banco de propostas existentes, versões e campos obrigatórios." },
  { id: "COM-03", dept: "comercial", text: "Como são precificados m³, diária e lump sum? Quais condições por cliente, tanque, resíduo e serviço?" },
  { id: "COM-04", dept: "comercial", text: "Como funcionam descontos, aprovação, BIDs, revisão, validade e envio?" },
  { id: "COM-05", dept: "comercial", text: "Como proposta, contrato, itens e operação se relacionam? Como são autorizados extras?" },
  { id: "COM-06", dept: "comercial", text: "Quanto tempo é gasto por proposta e qual volume mensal? Quais exceções mais comuns?" },
  // 07.2 Operações
  { id: "OPS-01", dept: "operacoes", text: "Demonstrar operação real desde a entrada até o encerramento." },
  { id: "OPS-02", dept: "operacoes", text: "Quais campos, horários, eventos, equipes, volumes e evidências constam na OS diária?" },
  { id: "OPS-03", dept: "operacoes", text: "Quem registra, corrige, valida e assina? Existe aprovação do cliente?" },
  { id: "OPS-04", dept: "operacoes", text: "Como identificar serviço adicional e vinculá-lo à proposta?" },
  { id: "OPS-05", dept: "operacoes", text: "Como fotos antes/depois e certificados são organizados, aprovados e enviados?" },
  { id: "OPS-06", dept: "operacoes", text: "Quais ambientes permitem dispositivos? Existe conectividade suficiente ou necessidade offline?" },
  // 07.3 Pessoas e mobilização
  { id: "PES-01", dept: "pessoas", text: "Como montam escalas? Onde registram folgas, indisponibilidade e operações simultâneas?" },
  { id: "PES-02", dept: "pessoas", text: "Como consultam e confirmam disponibilidade para uma demanda emergencial?" },
  { id: "PES-03", dept: "pessoas", text: "Quais funções, qualificações e requisitos de cliente são eliminatórios?" },
  { id: "PES-04", dept: "pessoas", text: "Como controlam descanso, aptidão e treinamentos? Quem libera a mobilização?" },
  { id: "PES-05", dept: "pessoas", text: "Quais alertas de vencimento e responsáveis? O aviso de 60 dias é regra ou sugestão?" },
  { id: "PES-06", dept: "pessoas", text: "Como funcionaria a confirmação por WhatsApp e como evitar escala duplicada?" },
  // 07.4 Ativos, compras e estoque
  { id: "ATV-01", dept: "ativos", text: "Inventário atual, TAGs, identificação física, localização e responsáveis." },
  { id: "ATV-02", dept: "ativos", text: "Como registram saída, retorno, utilização, danos e inspeções?" },
  { id: "ATV-03", dept: "ativos", text: "Existem planos preventivos, frequências e evidências de manutenção?" },
  { id: "ATV-04", dept: "ativos", text: "Como registram estoque mínimo, entradas, saídas, devoluções e consumo por operação?" },
  { id: "ATV-05", dept: "ativos", text: "Qual sistema de compras é obrigatório e quais dados/APIs/exportações existem?" },
  { id: "ATV-06", dept: "ativos", text: "Como negociam fornecedores e medem saving, custo e investimento em ativos novos?" },
  // 07.5 Medição e financeiro
  { id: "FIN-01", dept: "financeiro", text: "Como a OS se transforma em boletim de medição? Quais critérios por modalidade contratual?" },
  { id: "FIN-02", dept: "financeiro", text: "Quem cruza executado, contratado, medido, autorizado e faturado?" },
  { id: "FIN-03", dept: "financeiro", text: "Quais itens passam sem cobrança e como mensurar o histórico sem duplicidade?" },
  { id: "FIN-04", dept: "financeiro", text: "Qual a sequência real de medição, aceite, PO, NF e recebimento?" },
  { id: "FIN-05", dept: "financeiro", text: "Como custos são apropriados por operação e como se calcula margem?" },
  { id: "FIN-06", dept: "financeiro", text: "Como funcionam compras, contas a pagar, benefícios e aprovações? Identificar sistemas e donos." },
  // 07.6 QHSE / documentação
  { id: "QHS-01", dept: "qhse", text: "Quais procedimentos, instruções de trabalho, APRs, PTs e certificados existem por serviço?" },
  { id: "QHS-02", dept: "qhse", text: "Quais versões, normas aplicáveis e exigências específicas de clientes?" },
  { id: "QHS-03", dept: "qhse", text: "Quem revisa, aprova, assina e libera? Quais etapas não podem ser automatizadas?" },
  { id: "QHS-04", dept: "qhse", text: "Como a matriz de treinamentos é mantida e como são tratadas pendências?" },
  { id: "QHS-05", dept: "qhse", text: "Como preservar rastreabilidade de documentos e evidências para auditoria?" },
  // 07.7 Diretoria e TI
  { id: "DIR-01", dept: "diretoria", text: "Quais três resultados são indispensáveis para o primeiro ciclo?" },
  { id: "DIR-02", dept: "diretoria", text: "Quais operações/usuários servirão de piloto e quem aprova o aceite?" },
  { id: "DIR-03", dept: "diretoria", text: "Quais sistemas, licenças, acessos, políticas de dados e restrições existem?" },
  { id: "DIR-04", dept: "diretoria", text: "Como medir tempo, receita recuperada, mobilização, manutenção e margem hoje?" },
  { id: "DIR-05", dept: "diretoria", text: "Definir responsáveis, prioridade e data da próxima validação." },
];

export const DATAROOM_ITEMS: DataRoomItem[] = [
  { id: "DR-01", text: "Banco de propostas comerciais e amostras de BIDs, com dados minimizados." },
  { id: "DR-02", text: "Forms atual, campos, templates e regras." },
  { id: "DR-03", text: "Tabelas de preços por cliente e catálogo de serviços." },
  { id: "DR-04", text: "Contratos e POs de exemplo, regras de cobrança e autorização de extras." },
  { id: "DR-05", text: "OSs diárias reais anonimizadas." },
  { id: "DR-06", text: "Relatórios técnicos, fotos antes/depois e certificados de exemplo." },
  { id: "DR-07", text: "Boletins de medição, fluxo de aprovação e exemplos de faturamento." },
  { id: "DR-08", text: "Cadastro de colaboradores com campos necessários e dados anonimizados para desenvolvimento." },
  { id: "DR-09", text: "Planilhas de escala, folgas e mobilização." },
  { id: "DR-10", text: "Matriz de treinamentos, requisitos por função e validade." },
  { id: "DR-11", text: "Inventário de ativos, TAGs e movimentação." },
  { id: "DR-12", text: "Planos de manutenção e registros de inspeção." },
  { id: "DR-13", text: "Planilhas de estoque, consumo, compras e histórico de fornecedores." },
  { id: "DR-14", text: "Acesso autorizado ou documentação/exportação do sistema de compras." },
  { id: "DR-15", text: "Biblioteca de procedimentos, instruções, APRs e PTs." },
  { id: "DR-16", text: "Fluxo financeiro, centros de custos e benefícios; sem credenciais." },
  { id: "DR-17", text: "Logo vetorial, manual de marca se houver, materiais institucionais e fotos/vídeos autorizados." },
];

/* Estado inicial (reunião com o time em 08/12). Só status e nota curta,
   sem conteúdo das planilhas. Sessões já salvas no navegador não mudam. */
export const INITIAL_DISCOVERY: Record<string, { status: "pendente" | "em_discussao" | "validado" | "nao_aplicavel"; notes?: string }> = {
  "COM-02": { status: "em_discussao", notes: "Forms e app de propostas demonstrados em 08/12." },
  "OPS-01": { status: "em_discussao", notes: "Fluxo apresentado: aceite, OS, fila, RDO, certificado e RT." },
  "OPS-02": { status: "em_discussao", notes: "RDO com modelo fixo; modelo recebido." },
  "OPS-06": { status: "validado", notes: "Celular ou notebook; precisa funcionar sem sinal." },
  "PES-01": { status: "em_discussao", notes: "Escala e fila operacional em planilha; recebidas." },
  "PES-05": { status: "em_discussao", notes: "Controle de validade é o foco." },
  "PES-06": { status: "em_discussao", notes: "Convocação com resposta SIM ou NÃO." },
  "DIR-01": { status: "em_discussao", notes: "Prioridade inicial: equipe." },
  "DIR-03": { status: "em_discussao", notes: "Google Workspace, Apps Script e painel em Lovable." },
  "OPS-05": { status: "em_discussao", notes: "Mapeamento do Anderson: certificado de limpeza gerado por Apps Script; relatório técnico em Word." },
  "QHS-03": { status: "em_discussao", notes: "Mapeamento do Anderson: a IA não autoriza PT/PET nem libera espaço confinado." },
};

export const INITIAL_DATAROOM: Record<string, { status: "a_solicitar" | "solicitado" | "recebido" | "em_analise" | "nao_aplicavel"; notes?: string }> = {
  "DR-02": { status: "recebido", notes: "Forms e respostas, 08/12." },
  "DR-03": { status: "em_analise", notes: "Catálogo de serviços e procedimentos recebido; preços não." },
  "DR-05": { status: "em_analise", notes: "Modelo de RDO recebido." },
  "DR-09": { status: "recebido", notes: "Escala e fila operacional, 08/12." },
  "DR-15": { status: "solicitado", notes: "PR-OPE-011 e PR-OPE-025." },
  "DR-17": { status: "solicitado", notes: "Manual de marca." },
};

export const DISCOVERY_STATUS = [
  { id: "pendente", label: "A validar" },
  { id: "em_discussao", label: "Informado pela equipe" },
  { id: "validado", label: "Confirmado" },
  { id: "nao_aplicavel", label: "Não aplicável" },
] as const;

export const DATAROOM_STATUS = [
  { id: "a_solicitar", label: "Material pendente" },
  { id: "solicitado", label: "Solicitado" },
  { id: "recebido", label: "Recebido" },
  { id: "em_analise", label: "Em análise" },
  { id: "nao_aplicavel", label: "Não aplicável" },
] as const;

export const PRIORITIES = [
  { id: "", label: "Sem prioridade" },
  { id: "alta", label: "Alta" },
  { id: "media", label: "Média" },
  { id: "baixa", label: "Baixa" },
] as const;
