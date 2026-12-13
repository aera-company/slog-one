/* Rola até um elemento respeitando o Lenis (quando ativo) e o header fixo. */
type LenisLike = { scrollTo: (target: HTMLElement, opts?: { offset?: number }) => void };

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -56 });
  else el.scrollIntoView({ block: "start" });
}

export type DemoTab = "central" | "pessoas" | "propostas" | "operacao" | "receita" | "ativos" | "assistente";
export const DEMO_TAB_EVENT = "slog:demo-tab";

/** Abre uma aba da demonstração a partir de qualquer ponto da página. */
export function openDemoTab(tab: DemoTab) {
  window.dispatchEvent(new CustomEvent<DemoTab>(DEMO_TAB_EVENT, { detail: tab }));
  scrollToId(document.getElementById("operacao") ? "operacao" : "demonstracao");
}
