"use client";

import { useRef, useState } from "react";
import { SignaturePad, type SignaturePadHandle } from "@/components/commercial/SignaturePad";
import { brl } from "@/components/commercial/money";

/* Aceite simbólico com assinatura na tela. Fica neste aparelho; pode ser
   enviado pelo WhatsApp ou baixado como imagem. Contratação é em contrato. */
export function AcceptBlock({
  label,
  monthly,
  whatsapp,
  title,
  accent = "#ff6000",
}: {
  /** condição escolhida, em uma frase */
  label: string;
  monthly: number;
  whatsapp: string;
  title: React.ReactNode;
  accent?: string;
}) {
  const [name, setName] = useState("");
  const [hasInk, setHasInk] = useState(false);
  const [signed, setSigned] = useState<{ at: string; sig: string } | null>(null);
  const pad = useRef<SignaturePadHandle | null>(null);

  const full = `${label}. Gestão mensal de ${brl(monthly)} a partir da contra-entrega.`;

  const sign = () => {
    const sig = pad.current?.toDataURL();
    if (!sig || name.trim().length < 3) return;
    setSigned({ at: new Date().toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }), sig });
    requestAnimationFrame(() => document.getElementById("aceite-ok")?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };

  const waText = signed ? `Olá, Tiago. Aceito a condição comercial do SLOG ONE.\n${full}\nNome: ${name.trim()}\nData: ${signed.at}` : "";

  const download = async () => {
    if (!signed) return;
    const W = 1200;
    const H = 760;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#f4f5f6";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#082c9c";
    ctx.fillRect(0, 0, W, 150);
    ctx.fillStyle = "#ffffff";
    ctx.font = "500 40px system-ui, sans-serif";
    ctx.fillText("SLOG ONE · Aceite da condição comercial", 60, 92);
    ctx.fillStyle = "#161b22";
    ctx.font = "400 26px system-ui, sans-serif";
    [label, `Gestão mensal: ${brl(monthly)} a partir da contra-entrega`, `Nome: ${name.trim()}`, `Data: ${signed.at}`].forEach((l, i) => ctx.fillText(l, 60, 220 + i * 46));
    const img = new window.Image();
    await new Promise<void>((res) => {
      img.onload = () => res();
      img.src = signed.sig;
    });
    const sw = 560;
    const sh = (img.height / img.width) * sw;
    ctx.drawImage(img, 60, 420, sw, sh);
    ctx.strokeStyle = "#c4c9cf";
    ctx.beginPath();
    ctx.moveTo(60, 420 + sh + 6);
    ctx.lineTo(60 + sw, 420 + sh + 6);
    ctx.stroke();
    ctx.fillStyle = "#5b6470";
    ctx.font = "400 20px system-ui, sans-serif";
    ctx.fillText("Aceite simbólico de intenção. A contratação é formalizada em contrato.", 60, H - 50);
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "slog-one-aceite.png";
    a.click();
  };

  return (
    <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="v2-mono text-xs text-white/60">Aceite</p>
        <h2 className="mt-4 max-w-[12ch] text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.04em]">{title}</h2>
        <p className="mt-6 max-w-[40ch] leading-relaxed text-white/70">Assine com o dedo para registrar o aceite. Depois, envie para a AERA pelo WhatsApp. A contratação é formalizada em contrato.</p>
        <p className="mt-8 rounded-[16px] border border-white/15 bg-white/[0.06] p-4 text-sm leading-relaxed text-white/85">
          <span className="v2-mono block text-[11px] text-white/55">Condição</span>
          {full}
        </p>
        <a
          href="/condicao-comercial/proposta"
          download
          className="group mt-4 inline-flex min-h-12 items-center gap-3 rounded-full border border-white/25 bg-white/[0.06] py-1.5 pl-1.5 pr-5 text-sm text-white transition-colors hover:bg-white hover:text-[#071426]"
        >
          <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#071426] transition-colors group-hover:bg-[#ff6000] group-hover:text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19.5h14" />
            </svg>
          </span>
          Baixar proposta em PDF
        </a>
      </div>

      <div className="lg:col-span-7">
        {!signed ? (
          <div className="rounded-[24px] bg-[#f4f5f6] p-5 text-[#161b22] md:p-7">
            <label htmlFor="aceite-nome" className="v2-mono text-[11px] text-[#5b6470]">
              Nome de quem aceita
            </label>
            <input
              id="aceite-nome"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 80))}
              autoComplete="name"
              placeholder="Nome completo"
              className="mt-2 h-12 w-full rounded-[14px] border border-[#c4c9cf] bg-white px-4 text-base outline-none focus:border-[#082c9c]"
            />
            <p className="v2-mono mb-2 mt-5 text-[11px] text-[#5b6470]">Assinatura</p>
            <SignaturePad ref={pad} onChange={setHasInk} />
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={sign}
                disabled={!hasInk || name.trim().length < 3}
                style={{ background: accent }}
                className="h-12 rounded-full px-7 font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
              >
                Aceitar condição
              </button>
              <button type="button" onClick={() => pad.current?.clear()} className="h-12 rounded-full border border-[#c4c9cf] px-6 text-sm">
                Limpar
              </button>
              <span className="text-xs text-[#5b6470]">A assinatura fica só neste aparelho.</span>
            </div>
          </div>
        ) : (
          <div id="aceite-ok" className="rounded-[24px] bg-white p-6 text-[#161b22] md:p-8">
            <p className="v2-mono flex items-center gap-2 text-[11px] text-[#0f7a4a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0f7a4a]" />
              Aceite registrado · {signed.at}
            </p>
            <p className="mt-4 text-2xl font-light tracking-[-0.02em]">Obrigado, {name.trim().split(" ")[0]}.</p>
            <p className="mt-2 leading-relaxed text-[#5b6470]">{full}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={signed.sig} alt="Assinatura" className="mt-6 h-[110px] w-auto max-w-full border-b border-[#c4c9cf] object-contain" />
            <div className="mt-6 flex flex-wrap gap-3">
              {whatsapp && (
                <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full bg-[#082c9c] px-7 font-medium text-white">
                  Enviar aceite pelo WhatsApp
                </a>
              )}
              <button type="button" onClick={download} className="h-12 rounded-full border border-[#c4c9cf] px-6 text-sm">
                Baixar comprovante
              </button>
              <button
                type="button"
                onClick={() => {
                  setSigned(null);
                  setHasInk(false);
                }}
                className="h-12 rounded-full px-4 text-sm text-[#5b6470] underline-offset-4 hover:underline"
              >
                Refazer
              </button>
            </div>
            <p className="mt-6 text-xs leading-relaxed text-[#5b6470]">Aceite simbólico de intenção. Vigência, SLA, propriedade intelectual e proteção de dados são formalizados em contrato.</p>
          </div>
        )}
      </div>
    </div>
  );
}
