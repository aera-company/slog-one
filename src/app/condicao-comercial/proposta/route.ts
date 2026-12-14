import { cookies } from "next/headers";
import { createDecipheriv } from "node:crypto";
import { COMMERCIAL_COOKIE, hasAccess } from "@/server/commercial";
import { PROPOSTA_PDF_ENC } from "@/server/propostaPdf.enc";

/* Download da proposta comercial em PDF. Só com a senha da condição
   comercial (mesmo cookie). O arquivo fica cifrado no código e a chave
   vem de SLOG_COMMERCIAL_PDF_KEY, então o repositório público não expõe
   os valores. */
export const dynamic = "force-dynamic";

export async function GET() {
  const ok = hasAccess((await cookies()).get(COMMERCIAL_COOKIE)?.value);
  const key = process.env.SLOG_COMMERCIAL_PDF_KEY;
  if (!ok || !key) return new Response("Acesso restrito.", { status: 401, headers: { "Cache-Control": "no-store" } });

  try {
    const [iv, tag, data] = PROPOSTA_PDF_ENC.split(".").map((p) => Buffer.from(p, "base64"));
    const d = createDecipheriv("aes-256-gcm", Buffer.from(key, "base64"), iv);
    d.setAuthTag(tag);
    const pdf = Buffer.concat([d.update(data), d.final()]);
    return new Response(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Proposta-Comercial-SLOG-ONE-AERA.pdf"',
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return new Response("Proposta indisponível no momento.", { status: 500, headers: { "Cache-Control": "no-store" } });
  }
}
