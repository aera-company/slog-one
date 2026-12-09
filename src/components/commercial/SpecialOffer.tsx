"use client";

import Image from "next/image";
import { CommercialHeader } from "@/components/commercial/CommercialHeader";
import { AcceptBlock } from "@/components/commercial/AcceptBlock";
import { Footer } from "@/components/commercial/CommercialOffer";
import { brl } from "@/components/commercial/money";
import type { CommercialTerms } from "@/server/commercial";

/* ============================================================
   CONDIÇÃO ESPECIAL · à vista, fechando nesta semana, com o kit de
   marketing bonificado (landing page, folder e motion).
   Imagens do kit: geradas no Magnific, ilustrativas.
   ============================================================ */
const KIT = [
  { n: "01", t: "Landing page", d: "Apresentação digital do SLOG ONE para clientes e parceiros: serviços, diferenciais e contato.", img: "/media/commercial-kit/kit-landing.webp" },
  { n: "02", t: "Folder", d: "Material impresso e digital para reuniões, visitas técnicas e prospecção.", img: "/media/commercial-kit/kit-folder.webp" },
  { n: "03", t: "Motion", d: "Vídeo curto em formato vertical e horizontal para apresentar a SLOG CLEAN nas redes e em reuniões.", img: "/media/commercial-kit/kit-motion.webp" },
];

export function SpecialOffer({ terms }: { terms: CommercialTerms }) {
  const parcel = terms.total / terms.installments;
  const saving = terms.total - terms.cash;

  return (
    <main className="bg-[#071426] text-white">
      {/* abertura de impacto */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/media/commercial-kit/kit-packshot.webp" alt="" fill priority sizes="100vw" className="v3-kenburns object-cover object-[70%_50%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#071426] via-[#071426]/80 to-[#071426]/10" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#071426] to-transparent" />
        </div>
        <CommercialHeader back={{ href: "/condicao-comercial", label: "Condição padrão" }} />
        <div className="relative mx-auto max-w-[1200px] px-5 pb-24 pt-14 md:px-10 md:pb-36 md:pt-24">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#ff6000] px-4 py-2 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            Condição especial · fechando esta semana
          </p>
          <h1 className="mt-8 max-w-[13ch] text-[clamp(2.8rem,7.6vw,7rem)] font-light leading-[0.95] tracking-[-0.045em]">
            Feche à vista e leve o kit de <em className="v2-accent text-[#ff8a3d]">marketing</em>.
          </h1>

          <div className="mt-12 flex flex-wrap items-end gap-x-10 gap-y-6">
            <div>
              <p className="v2-mono text-[11px] text-white/60">Implantação à vista</p>
              <p className="mt-2 text-[clamp(3.6rem,10vw,8.5rem)] font-light leading-[0.9] tracking-[-0.055em]">{brl(terms.cash)}</p>
            </div>
            <div className="pb-2">
              <p className="text-lg text-white/55">
                de <s>{brl(terms.total)}</s>
              </p>
              <p className="mt-1 text-lg">
                economia de <strong className="font-medium text-[#ff8a3d]">{brl(saving)}</strong>
              </p>
            </div>
          </div>

          <div className="mt-10 inline-flex items-center gap-4 rounded-[20px] border border-white/20 bg-white/10 p-4 pr-6 backdrop-blur-md">
            <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ff6000] text-2xl font-light">
              +
            </span>
            <span>
              <span className="block text-lg">Kit de marketing bonificado</span>
              <span className="block text-sm text-white/70">Landing page, folder e motion</span>
            </span>
          </div>
        </div>
      </section>

      {/* o kit */}
      <section className="relative mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="v2-mono text-xs text-white/60">O kit · bonificado</p>
            <h2 className="mt-4 max-w-[16ch] text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.04em]">
              A SLOG CLEAN apresentada à <em className="v2-accent">altura</em>.
            </h2>
          </div>
          <p className="max-w-[40ch] leading-relaxed text-white/65">Uma narrativa, três peças. Direção criativa da AERA, no mesmo padrão do SLOG ONE.</p>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {KIT.map((k) => (
            <li key={k.t} className="group overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={k.img} alt={`${k.t} (ilustração)`} fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                <span className="absolute left-4 top-4 rounded-full bg-[#ff6000] px-3 py-1 text-[11px] font-medium">Bonificado</span>
              </div>
              <div className="p-6">
                <p className="v2-mono text-[11px] text-white/50">{k.n}</p>
                <p className="mt-2 text-2xl font-light tracking-[-0.02em]">{k.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{k.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="v2-mono mt-4 text-[11px] text-white/45">Imagens ilustrativas. As peças finais são desenvolvidas com a marca e o conteúdo da SLOG CLEAN.</p>
      </section>

      {/* comparação */}
      <section className="bg-[#f4f5f6] text-[#161b22]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-10 md:py-28">
          <p className="v2-mono text-xs text-[#5b6470]">Compare</p>
          <h2 className="mt-4 max-w-[18ch] text-[clamp(2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.04em]">
            Mesmo sistema. Mais <em className="v2-accent">entrega</em>.
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <div className="rounded-[24px] border border-[#d5d9de] bg-white p-7 md:p-9">
              <p className="v2-mono text-[11px] text-[#5b6470]">Condição padrão</p>
              <p className="mt-5 text-[clamp(2rem,4vw,3rem)] font-light leading-none tracking-[-0.04em]">{brl(terms.total)}</p>
              <ul className="mt-8 flex flex-col gap-3 text-[#5b6470]">
                <Li>Entrada de {brl(parcel)}</Li>
                <Li>{brl(parcel)} na contra-entrega</Li>
                <Li muted>Kit de marketing não incluído</Li>
              </ul>
            </div>
            <div className="relative rounded-[24px] bg-[#ff6000] p-7 text-white shadow-[0_40px_70px_-40px_rgba(255,96,0,.9)] md:p-9">
              <p className="v2-mono text-[11px] text-white/80">Condição especial · esta semana</p>
              <p className="mt-5 text-[clamp(2rem,4vw,3rem)] font-light leading-none tracking-[-0.04em]">{brl(terms.cash)}</p>
              <ul className="mt-8 flex flex-col gap-3">
                <Li on>Pagamento único, à vista</Li>
                <Li on>Economia de {brl(saving)}</Li>
                <Li on>Landing page, folder e motion bonificados</Li>
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm text-[#5b6470]">
            Nas duas condições, a gestão mensal é de {brl(terms.monthly)}, a partir da contra-entrega. Valores em reais, impostos inclusos.
          </p>
        </div>
      </section>

      {/* aceite */}
      <section className="relative overflow-hidden bg-[#071426]">
        <AcceptBlock
          title={
            <>
              Fechamos <em className="v2-accent text-[#ff8a3d]">esta semana</em>?
            </>
          }
          label={`Implantação à vista de ${brl(terms.cash)}, com kit de marketing bonificado (landing page, folder e motion)`}
          monthly={terms.monthly}
          whatsapp={terms.whatsapp}
        />
        <Footer />
      </section>
    </main>
  );
}

function Li({ children, on = false, muted = false }: { children: React.ReactNode; on?: boolean; muted?: boolean }) {
  return (
    <li className={`flex items-start gap-3 leading-snug ${muted ? "line-through opacity-60" : ""}`}>
      <span aria-hidden className={`mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] ${on ? "bg-white text-[#ff6000]" : "bg-[#e9ebee] text-[#5b6470]"}`}>
        {muted ? "×" : "✓"}
      </span>
      {children}
    </li>
  );
}
