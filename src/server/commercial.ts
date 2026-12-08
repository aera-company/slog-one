import { createHmac, timingSafeEqual } from "node:crypto";

/* ============================================================
   CONDIÇÃO COMERCIAL · acesso com senha (V4, 08/12)
   O repositório é público: senha, segredo do cookie e valores NÃO ficam
   no código. Tudo vem de variáveis de ambiente (Vercel e .env.local):
     SLOG_COMMERCIAL_PASSWORD  senha combinada com o cliente
     SLOG_COMMERCIAL_SECRET    texto aleatório para assinar o cookie
     SLOG_COMMERCIAL_TERMS     JSON com os valores (ver CommercialTerms)
   Os valores só são renderizados no servidor depois da senha certa.
   ============================================================ */

export const COMMERCIAL_COOKIE = "slog_cc";
export const COMMERCIAL_PATH = "/condicao-comercial";

export type CommercialTerms = {
  /** implantação paga à vista, com o kit de marketing */
  cash: number;
  /** implantação no valor cheio */
  total: number;
  /** número de parcelas do valor cheio */
  installments: number;
  /** gestão mensal após a contra-entrega */
  monthly: number;
  /** WhatsApp para o aceite, só dígitos com DDI */
  whatsapp: string;
};

const norm = (s: string) => s.normalize("NFKC").toLowerCase().replace(/\s+/g, "");

export function isConfigured(): boolean {
  return Boolean(process.env.SLOG_COMMERCIAL_PASSWORD && process.env.SLOG_COMMERCIAL_SECRET && readTerms());
}

function sign(value: string): string {
  return createHmac("sha256", process.env.SLOG_COMMERCIAL_SECRET ?? "").update(value).digest("base64url");
}

/** Token do cookie. Trocar a senha invalida os acessos anteriores. */
export function accessToken(): string {
  return sign(`v1:${norm(process.env.SLOG_COMMERCIAL_PASSWORD ?? "")}`);
}

function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Aceita "slog 2027", "SLOG2027" etc.: ignora espaços e maiúsculas. */
export function checkPassword(input: string): boolean {
  const expected = process.env.SLOG_COMMERCIAL_PASSWORD;
  if (!expected) return false;
  return safeEqual(sign(norm(input)), sign(norm(expected)));
}

export function hasAccess(cookieValue: string | undefined): boolean {
  if (!cookieValue || !isConfigured()) return false;
  return safeEqual(cookieValue, accessToken());
}

export function readTerms(): CommercialTerms | null {
  try {
    const raw = JSON.parse(process.env.SLOG_COMMERCIAL_TERMS ?? "");
    const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null);
    const cash = n(raw.cash);
    const total = n(raw.total);
    const installments = n(raw.installments);
    const monthly = n(raw.monthly);
    const whatsapp = typeof raw.whatsapp === "string" ? raw.whatsapp.replace(/\D/g, "") : "";
    if (!cash || !total || !installments || !monthly) return null;
    return { cash, total, installments: Math.round(installments), monthly, whatsapp };
  } catch {
    return null;
  }
}
