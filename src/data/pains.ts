import type { DemoTab } from "../lib/scrollTo";

/* ============================================================
   O QUE OUVIMOS · trechos da conversa de 04/12/2026
   Falas de quem toca a operação, editadas só para leitura (sem
   palavrões, sem nomes). O tempo indica o ponto da gravação.
   A página é privada: não publicar sem autorização.
   ============================================================ */
export type Pain = {
  id: string;
  theme: string;
  at: string;
  quote: string;
  answer: string;
  tab?: DemoTab;
  cta: string;
};

export const PAINS: Pain[] = [
  {
    id: "receita",
    theme: "Dinheiro na mesa",
    at: "02:04",
    quote: "No corre-corre, sempre passa alguma coisa. Tá deixando dinheiro na mesa.",
    answer: "Cada serviço executado é conferido contra a proposta antes da medição.",
    tab: "receita",
    cta: "Ver a conferência",
  },
  {
    id: "rotina",
    theme: "Só o emergencial",
    at: "09:08",
    quote: "É tanta coisa que tu não consegue fazer nada. Faz só o emergencial.",
    answer: "A operação inteira numa tela: quem está onde, o que vence, o que falta cobrar.",
    tab: "central",
    cta: "Ver o painel",
  },
  {
    id: "propostas",
    theme: "Propostas",
    at: "10:37",
    quote: "Monta cinco, seis propostas num dia. Coisa que resolve em um dia, vai resolver em uma hora.",
    answer: "Tabela do cliente, modalidade e equipe viram um rascunho em segundos.",
    tab: "propostas",
    cta: "Gerar uma proposta",
  },
  {
    id: "pessoas",
    theme: "Quem está disponível",
    at: "20:17",
    quote: "Eu tenho que ligar pros meninos pra saber se tem gente disponível.",
    answer: "Disponibilidade, função e treinamento válido consultados na hora.",
    tab: "pessoas",
    cta: "Montar uma equipe",
  },
  {
    id: "treinamentos",
    theme: "Treinamentos",
    at: "13:57",
    quote: "Porrada de treinamento. Não pode vencer essas coisas.",
    answer: "Matriz de treinamentos com aviso antes do vencimento, para o gestor e para o colaborador.",
    tab: "pessoas",
    cta: "Ver os alertas",
  },
  {
    id: "ativos",
    theme: "Equipamentos",
    at: "08:51",
    quote: "Se deixar correr solto, deprecia rápido. Você perdeu dinheiro.",
    answer: "Cada equipamento com TAG, horas de uso, operações e preventiva registrada.",
    tab: "ativos",
    cta: "Abrir uma ficha",
  },
  {
    id: "medida",
    theme: "Sistema de prateleira",
    at: "19:32",
    quote: "Não foi do jeito que eu queria. Ainda dependia de 80% de interferência humana.",
    answer: "Feito sob medida, a partir de uma operação real mostrada pela equipe.",
    cta: "Ir para o discovery",
  },
];

export const PAIN_CLOSING = {
  at: "24:48",
  quote: "O que eu puder fazer de tecnologia para eles não desperdiçarem mais o tempo deles.",
};
