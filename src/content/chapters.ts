/* Seções da apresentação. id = âncora / link direto. */
export const CHAPTERS = [
  { id: "inicio", n: "01", title: "Início" },
  { id: "dores", n: "02", title: "O que ouvimos" },
  { id: "sistema", n: "03", title: "O sistema" },
  { id: "demonstracao", n: "04", title: "Demonstração" },
  { id: "cenario", n: "05", title: "Sábado à noite" },
  { id: "etapas", n: "06", title: "Etapas" },
  { id: "discovery", n: "07", title: "Discovery" },
  { id: "fechamento", n: "08", title: "Próximos passos" },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

export function chapter(id: ChapterId) {
  return CHAPTERS.find((c) => c.id === id)!;
}
