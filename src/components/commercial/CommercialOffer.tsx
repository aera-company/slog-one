"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { lock } from "@/app/condicao-comercial/actions";
import { SymbolMark } from "@/components/commercial/SymbolMark";
import { SignaturePad, type SignaturePadHandle } from "@/components/commercial/SignaturePad";
import type { CommercialTerms } from "@/server/commercial";

/* ============================================================
   CONDIÇÃO COMERCIAL (só depois da senha)
   Valores chegam por props vindas do servidor (variáveis de ambiente).
   A assinatura é um aceite simbólico: fica neste aparelho e pode ser
   enviada pelo WhatsApp ou baixada. A contratação é feita em contrato.
   ============================================================ */
type Option = "avista" | "parcelado";

const BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });
const brl = (n: number) => BRL.format(n);

const SCOPE = [
  { t: "Escala e fila operacional", d: "Quem está onde, quem embarca primeiro pela regra de ciclos e folgas." },
  { t: "Validade de NR, ASO e certificados", d: "Aviso antes de vencer e bloqueio de quem está com documento vencido." },
  { t: "Convocação por WhatsApp", d: "Mensagem de embarque com resposta SIM ou NÃO, de volta para a escala." },
  { t: "Um número, uma vez", d: "Proposta e OS numeradas num só ponto, cadastro único de clientes e embarcações." },
  { t: "Acesso e rastreabilidade", d: "Login pela conta da empresa, perfis por função e registro de alterações." },
];

const INCLUDED = ["Discovery e validação com o time", "UX/UI e desenvolvimento", "Homologação e orientação de uso", "Gestão mensal: suporte, correções e evolução dentro da capacidade pactuada"];
const NOT_INCLUDED = ["Etapas seguintes do roadmap, orçadas à parte", "Integrações e migrações não acordadas", "Licenças, infraestrutura e consumo extraordinário"];

export function CommercialOffer({ terms }: { terms: CommercialTerms }) {
  const [opt, setOpt] = useState<Option>("avista");
  const [name, setName] = useState("");
  const [hasInk, setHasInk] = useState(false);
  const [signed, setSigned] = useState<{ at: string; sig: string } | null>(null);
  const pad = useRef<SignaturePadHandle | null>(null);

  const parcel = terms.total / terms.installments;
  const saving = terms.total - terms.cash;
  const optLabel =
    opt === "avista"
      ? `Implantação à vista, ${brl(terms.cash)}, com kit de marketing básico`
      : `Implantação em ${terms.installments} vezes de ${brl(parcel)} (total ${brl(terms.total)})`;

  const sign = () => {
    const sig = pad.current?.toDataURL();
    if (!sig || name.trim().length < 3) return;
    setSigned({ at: new Date().toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }), sig });
    requestAnimationFrame(() => document.getElementById("aceite-ok")?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };

  const waText = signed
    ? `Olá, Tiago. Aceito a condição comercial do SLOG ONE.\n${optLabel}.\nGestão mensal: ${brl(terms.monthly)} a partir da contra-entrega.\nNome: ${name.trim()}\nData: ${signed.at}`
    : "";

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
    const lines = [optLabel, `Gestão mensal: ${brl(terms.monthly)} a partir da contra-entrega`, `Nome: ${name.trim()}`, `Data: ${signed.at}`];
    lines.forEach((l, i) => ctx.fillText(l, 60, 220 + i * 46));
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
    <main className="bg-[#f4f5f6] text-[#161b22]">
      {/* abertura */}
      <section className="relative overflow-hidden bg-[#082c9c] text-white">
        <div aria-hidden className="pointer-events-none absolute -right-[16vw] -top-[10vw] w-[64vw] max-w-[860px] opacity-[0.13]">
          <SymbolMark mono />
        </div>
        <header className="relative mx-auto flex max-w-[1200px] items-center justify-between px-5 py-6 md:px-10">
          <Link href="/" className="flex items-center gap-3 text-[15px] tracking-[-0.02em]">
            <span className="h-6 w-6">
              <SymbolMark />
            </span>
            SLOG ONE
          </Link>
          <form action={lock}>
            <button type="submit" className="v2-mono rounded-full border border-white/30 px-4 py-2 text-[11px] text-white/80 transition-colors hover:bg-white hover:text-[#082c9c]">
              Fechar acesso
            </button>
          </form>
        </header>
        <div className="relative mx-auto max-w-[1200px] px-5 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24">
          <p className="v2-mono flex items-center gap-3 text-xs text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
            Proposta comercial · SLOG CLEAN SERVICES
          </p>
          <h1 className="mt-6 max-w-[14ch] text-[clamp(2.8rem,8vw,7.2rem)] font-light leading-[0.95] tracking-[-0.045em]">
            Vamos começar pela <em className="v2-accent">equipe</em>.
          </h1>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-white/80">Implantação da primeira etapa do SLOG ONE, seguida de gestão mensal e evolução por etapas. Fechando nesta semana, com pagamento à vista, a SLOG CLEAN ganha uma condição diferenciada.</p>
          <div className="mt-14 grid max-w-[880px] gap-px overflow-hidden rounded-[22px] border border-white/20 bg-white/20 sm:grid-cols-3">
            <Stat k="À vista" v={brl(terms.cash)} />
            <Stat k={`Em ${terms.installments} vezes`} v={`${terms.installments} × ${brl(parcel)}`} />
            <Stat k="Gestão mensal" v={brl(terms.monthly)} />
          </div>
        </div>
      </section>

      {/* escopo */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        <p className="v2-mono text-xs text-[#5b6470]">01 · O que entra na primeira etapa</p>
        <h2 className="mt-4 max-w-[18ch] text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.04em]">
          Equipe certa, no embarque certo, com tudo <em className="v2-accent">válido</em>.
        </h2>
        <ol className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SCOPE.map((s, i) => (
            <li key={s.t} className="rounded-[20px] border border-[#d5d9de] bg-white p-6">
              <span className="v2-mono text-[11px] text-[#ff6000]">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-lg leading-snug tracking-[-0.015em]">{s.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#5b6470]">{s.d}</p>
            </li>
          ))}
          <li className="flex flex-col justify-end rounded-[20px] bg-[#161b22] p-6 text-white">
            <p className="text-sm leading-relaxed text-white/75">Na primeira etapa, as planilhas, o Forms e o app de propostas continuam como base. O SLOG ONE conecta e organiza o que já existe.</p>
          </li>
        </ol>
      </section>

      {/* investimento */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
          <p className="v2-mono text-xs text-[#5b6470]">02 · Investimento</p>
          <h2 className="mt-4 max-w-[18ch] text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.04em]">
            Escolha a forma de <em className="v2-accent">pagamento</em>.
          </h2>

          <div role="radiogroup" aria-label="Forma de pagamento da implantação" className="mt-12 grid gap-4 lg:grid-cols-2">
            <button
              type="button"
              role="radio"
              aria-checked={opt === "avista"}
              onClick={() => setOpt("avista")}
              className={`relative flex flex-col overflow-hidden rounded-[24px] p-7 text-left transition-[box-shadow,transform] md:p-9 ${
                opt === "avista" ? "bg-[#082c9c] text-white shadow-[0_30px_60px_-30px_rgba(8,44,156,.8)]" : "border border-[#d5d9de] bg-[#f4f5f6] hover:-translate-y-0.5"
              }`}
            >
              <span className="flex flex-wrap items-center justify-between gap-3 md:pr-10">
                <span className="v2-mono text-[11px] opacity-80">Implantação à vista</span>
                <span className="rounded-full bg-[#ff6000] px-3 py-1 text-[11px] font-medium text-white">Fechando nesta semana</span>
              </span>
              <span className="mt-6 text-[clamp(2.6rem,5.4vw,4.4rem)] font-light leading-none tracking-[-0.045em]">{brl(terms.cash)}</span>
              <span className="mt-3 text-sm opacity-80">
                <s>{brl(terms.total)}</s> · economia de {brl(saving)}
              </span>
              <span className={`mt-8 flex items-center gap-3 rounded-[16px] p-4 ${opt === "avista" ? "bg-white/10" : "bg-white"}`}>
                <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff6000] text-lg text-white">
                  +
                </span>
                <span>
                  <span className="block font-medium">Kit de marketing básico</span>
                  <span className="block text-sm opacity-75">Incluído nesta condição</span>
                </span>
              </span>
              <Check on={opt === "avista"} />
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={opt === "parcelado"}
              onClick={() => setOpt("parcelado")}
              className={`relative flex flex-col rounded-[24px] p-7 text-left transition-[box-shadow,transform] md:p-9 ${
                opt === "parcelado" ? "bg-[#161b22] text-white shadow-[0_30px_60px_-30px_rgba(7,20,38,.8)]" : "border border-[#d5d9de] bg-[#f4f5f6] hover:-translate-y-0.5"
              }`}
            >
              <span className="v2-mono text-[11px] opacity-80">Implantação em {terms.installments} vezes</span>
              <span className="mt-6 text-[clamp(2.6rem,5.4vw,4.4rem)] font-light leading-none tracking-[-0.045em]">
                {terms.installments} × {brl(parcel)}
              </span>
              <span className="mt-3 text-sm opacity-80">Total {brl(terms.total)}</span>
              <span className="mt-8 grid gap-2 text-sm">
                <span className={`flex justify-between gap-3 rounded-[12px] px-4 py-3 ${opt === "parcelado" ? "bg-white/10" : "bg-white"}`}>
                  <span>Na aprovação e início</span>
                  <span>{brl(parcel)}</span>
                </span>
                <span className={`flex justify-between gap-3 rounded-[12px] px-4 py-3 ${opt === "parcelado" ? "bg-white/10" : "bg-white"}`}>
                  <span>Na contra-entrega da etapa 1</span>
                  <span>{brl(parcel)}</span>
                </span>
              </span>
              <Check on={opt === "parcelado"} />
            </button>
          </div>

          <div className="mt-4 grid gap-4 rounded-[24px] border border-[#d5d9de] p-7 md:grid-cols-[1fr_auto] md:items-center md:p-9">
            <div>
              <p className="v2-mono text-[11px] text-[#5b6470]">Gestão mensal · a partir da contra-entrega</p>
              <p className="mt-3 max-w-[56ch] leading-relaxed text-[#5b6470]">Sustentação, suporte, correções e evolução contínua, com reuniões de acompanhamento. Período inicial de 3 a 6 meses, ajustável de comum acordo.</p>
            </div>
            <p className="text-[clamp(2rem,4vw,3rem)] font-light leading-none tracking-[-0.04em]">
              {brl(terms.monthly)}
              <span className="text-base text-[#5b6470]"> /mês</span>
            </p>
          </div>
          <p className="mt-4 text-sm text-[#5b6470]">Valores em reais, impostos inclusos. Implantação e gestão mensal são remunerações distintas.</p>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <List title="Incluído" items={INCLUDED} tone="ok" />
            <List title="Não incluído sem contratação específica" items={NOT_INCLUDED} tone="muted" />
          </div>
        </div>
      </section>

      {/* aceite */}
      <section className="relative overflow-hidden bg-[#071426] text-white">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="v2-mono text-xs text-white/60">03 · Aceite</p>
            <h2 className="mt-4 max-w-[12ch] text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.04em]">
              Vamos <em className="v2-accent">juntos</em>?
            </h2>
            <p className="mt-6 max-w-[40ch] leading-relaxed text-white/70">Assine com o dedo para registrar o aceite da condição escolhida. Depois, envie para a AERA pelo WhatsApp. A contratação é formalizada em contrato.</p>
            <p className="mt-8 rounded-[16px] border border-white/15 bg-white/[0.06] p-4 text-sm leading-relaxed text-white/85">
              <span className="v2-mono block text-[11px] text-white/55">Condição escolhida</span>
              {optLabel}. Gestão mensal de {brl(terms.monthly)}.
            </p>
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
                    className="h-12 rounded-full bg-[#ff6000] px-7 font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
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
                <p className="mt-2 leading-relaxed text-[#5b6470]">
                  {optLabel}. Gestão mensal de {brl(terms.monthly)}.
                </p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={signed.sig} alt="Assinatura" className="mt-6 h-[110px] w-auto max-w-full border-b border-[#c4c9cf] object-contain" />
                <div className="mt-6 flex flex-wrap gap-3">
                  {terms.whatsapp && (
                    <a
                      href={`https://wa.me/${terms.whatsapp}?text=${encodeURIComponent(waText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center rounded-full bg-[#082c9c] px-7 font-medium text-white"
                    >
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

        <footer className="mx-auto flex max-w-[1200px] flex-col gap-4 border-t border-white/15 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex items-center gap-5">
            <Image src="/brand/slog-horizontal-white.svg" alt="SLOG CLEAN SERVICES" width={130} height={58} className="h-7 w-auto" />
            <span aria-hidden className="text-white/50">
              ×
            </span>
            <Image src="/brand/aera-wordmark-white.png" alt="AERA" width={120} height={28} className="h-[13px] w-auto" />
          </div>
          <p className="v2-mono text-[11px] text-white/55">Proposta comercial · dezembro de 2026 · página restrita, não indexada</p>
        </footer>
      </section>
    </main>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="bg-[#082c9c] p-5 md:p-6">
      <p className="v2-mono text-[11px] text-white/65">{k}</p>
      <p className="mt-2 text-[clamp(1.4rem,2.6vw,2rem)] font-light tracking-[-0.03em]">{v}</p>
    </div>
  );
}

function Check({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={`absolute right-6 top-6 hidden h-7 w-7 items-center justify-center rounded-full border text-sm md:flex ${on ? "border-white bg-white text-[#082c9c]" : "border-[#c4c9cf]"}`}>
      {on ? "✓" : ""}
    </span>
  );
}

function List({ title, items, tone }: { title: string; items: string[]; tone: "ok" | "muted" }) {
  return (
    <div className="rounded-[20px] border border-[#d5d9de] p-6">
      <p className="v2-mono text-[11px] text-[#5b6470]">{title}</p>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 leading-snug">
            <span aria-hidden className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${tone === "ok" ? "bg-[#082c9c]" : "bg-[#c4c9cf]"}`} />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
