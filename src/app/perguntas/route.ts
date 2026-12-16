import { cookies } from "next/headers";
import { createDecipheriv, createHmac, timingSafeEqual } from "node:crypto";
import { PERGUNTAS_HTML_ENC } from "@/server/perguntasHtml.enc";

/* ============================================================
   PERGUNTAS DA V01 · formulário para o Anderson (16/12)
   Página com senha, separada da condição comercial. O repositório é
   público, então nada sensível fica no código:
     SLOG_PERGUNTAS_PASSWORD  senha combinada
     SLOG_PERGUNTAS_KEY       chave do HTML cifrado (perguntasHtml.enc.ts)
     SLOG_COMMERCIAL_SECRET   reaproveitado para assinar o cookie
   ============================================================ */

export const dynamic = "force-dynamic";

const COOKIE = "slog_pq";
const PATH = "/perguntas";

const norm = (s: string) => s.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
const sign = (v: string) => createHmac("sha256", process.env.SLOG_COMMERCIAL_SECRET ?? "").update(v).digest("base64url");
const configured = () =>
  Boolean(process.env.SLOG_PERGUNTAS_PASSWORD && process.env.SLOG_PERGUNTAS_KEY && process.env.SLOG_COMMERCIAL_SECRET);
const token = () => sign(`pq1:${norm(process.env.SLOG_PERGUNTAS_PASSWORD ?? "")}`);

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

const headers = { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };

function senhaPage(erro?: string) {
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>SLOG ONE · perguntas da V01</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6f6f3;color:#1d1d1b;font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,sans-serif}
form{background:#fff;border:1px solid #e2e2dc;border-radius:12px;padding:32px;width:min(380px,90vw)}
.m{font-size:13px;color:#0f6e56;font-weight:600}h1{font-size:22px;font-weight:600;margin:6px 0 18px}
input{width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border:1px solid #cfcfc8;border-radius:8px}
input:focus{outline:2px solid #0f6e56;outline-offset:1px}
button{margin-top:12px;width:100%;font:inherit;font-weight:600;padding:10px;border-radius:8px;border:0;background:#0f6e56;color:#fff;cursor:pointer}
.e{color:#a32d2d;font-size:14px;margin:10px 0 0}</style></head>
<body><form method="post" action="${PATH}"><div class="m">SLOG ONE · AERA</div><h1>Perguntas para fechar a V01</h1>
<input type="password" name="senha" placeholder="Senha" autocomplete="current-password" autofocus required maxlength="120">
<button type="submit">Entrar</button>${erro ? `<p class="e">${erro}</p>` : ""}</form></body></html>`;
}

export async function GET() {
  if (!configured()) return new Response(senhaPage("Página indisponível no momento."), { status: 503, headers });
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v || !safeEqual(v, token())) return new Response(senhaPage(), { headers });

  try {
    const [iv, tag, data] = PERGUNTAS_HTML_ENC.split(".").map((p) => Buffer.from(p, "base64"));
    const d = createDecipheriv("aes-256-gcm", Buffer.from(process.env.SLOG_PERGUNTAS_KEY ?? "", "base64"), iv);
    d.setAuthTag(tag);
    const html = Buffer.concat([d.update(data), d.final()]).toString("utf8");
    return new Response(html, { headers });
  } catch {
    return new Response(senhaPage("Formulário indisponível no momento."), { status: 500, headers });
  }
}

export async function POST(req: Request) {
  if (!configured()) return new Response(senhaPage("Página indisponível no momento."), { status: 503, headers });
  const form = await req.formData();
  const pass = String(form.get("senha") ?? "").slice(0, 120);
  if (!safeEqual(sign(norm(pass)), sign(norm(process.env.SLOG_PERGUNTAS_PASSWORD ?? "")))) {
    await new Promise((r) => setTimeout(r, 600));
    return new Response(senhaPage("Senha incorreta. Confira com a AERA."), { status: 401, headers });
  }
  (await cookies()).set(COOKIE, token(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: PATH,
    maxAge: 60 * 60 * 24 * 30,
  });
  return new Response(null, { status: 303, headers: { Location: PATH } });
}
