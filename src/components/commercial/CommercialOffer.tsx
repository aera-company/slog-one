"use client";

import Image from "next/image";
import Link from "next/link";
import { SymbolMark } from "@/components/commercial/SymbolMark";
import { CommercialHeader } from "@/components/commercial/CommercialHeader";
import { AcceptBlock } from "@/components/commercial/AcceptBlock";
import { brl } from "@/components/commercial/money";
import type { CommercialTerms } from "@/server/commercial";

/* ============================================================
   CONDIÇÃO COMERCIAL (só depois da senha)
   Padrão: implantação em entrada + contra-entrega. A condição especial
   (à vista, nesta semana, com kit bonificado) fica numa tela própria.
   Valores vêm do servidor (variáveis de ambiente).
   ============================================================ */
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
  const parcel = terms.total / terms.installments;

  return (
    <main className="bg-[#f4f5f6] text-[#161b22]">
      {/* abertura */}
      <section className="relative overflow-hidden bg-[#082c9c] text-white">
        <div aria-hidden className="pointer-events-none absolute -right-[16vw] -top-[10vw] w-[64vw] max-w-[860px] opacity-[0.13]">
          <SymbolMark mono />
        </div>
        <CommercialHeader />
        <div className="relative mx-auto max-w-[1200px] px-5 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24">
          <p className="v2-mono flex items-center gap-3 text-xs text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
            Proposta comercial · SLOG CLEAN SERVICES
          </p>
          <h1 className="mt-6 max-w-[14ch] text-[clamp(2.8rem,8vw,7.2rem)] font-light leading-[0.95] tracking-[-0.045em]">
            Vamos começar pela <em className="v2-accent">equipe</em>.
          </h1>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-white/80">Implantação da primeira etapa do SLOG ONE, seguida de gestão mensal e evolução por etapas.</p>
          <div className="mt-14 grid max-w-[880px] gap-px overflow-hidden rounded-[22px] border border-white/20 bg-white/20 sm:grid-cols-3">
            <Stat k="Entrada" v={brl(parcel)} />
            <Stat k="Na contra-entrega" v={brl(parcel)} />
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
            Implantação em duas <em className="v2-accent">etapas</em> de pagamento.
          </h2>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            <div className="rounded-[24px] bg-[#161b22] p-7 text-white md:p-9 lg:col-span-7">
              <p className="v2-mono text-[11px] text-white/65">Implantação · etapa 1</p>
              <p className="mt-6 text-[clamp(2.6rem,5.4vw,4.4rem)] font-light leading-none tracking-[-0.045em]">{brl(terms.total)}</p>
              <p className="mt-3 text-sm text-white/65">Valor total, impostos inclusos</p>
              <div className="mt-8 grid gap-2 text-sm sm:grid-cols-2">
                <div className="rounded-[14px] bg-white/10 p-4">
                  <p className="v2-mono text-[11px] text-white/60">Entrada</p>
                  <p className="mt-2 text-2xl font-light tracking-[-0.02em]">{brl(parcel)}</p>
                  <p className="mt-1 text-white/65">Na aprovação e início do projeto</p>
                </div>
                <div className="rounded-[14px] bg-white/10 p-4">
                  <p className="v2-mono text-[11px] text-white/60">Contra-entrega</p>
                  <p className="mt-2 text-2xl font-light tracking-[-0.02em]">{brl(parcel)}</p>
                  <p className="mt-1 text-white/65">No aceite da etapa 1</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col rounded-[24px] border border-[#d5d9de] p-7 md:p-9 lg:col-span-5">
              <p className="v2-mono text-[11px] text-[#5b6470]">Gestão mensal · após a contra-entrega</p>
              <p className="mt-6 text-[clamp(2.2rem,4.4vw,3.4rem)] font-light leading-none tracking-[-0.04em]">
                {brl(terms.monthly)}
                <span className="text-base text-[#5b6470]"> /mês</span>
              </p>
              <p className="mt-auto pt-8 leading-relaxed text-[#5b6470]">Sustentação, suporte, correções e evolução contínua, com reuniões de acompanhamento. Período inicial de 3 a 6 meses, ajustável de comum acordo.</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-[#5b6470]">Valores em reais, impostos inclusos. Implantação e gestão mensal são remunerações distintas.</p>

          {/* chamada para a condição especial */}
          <Link
            href="/condicao-comercial/especial"
            className="group relative mt-10 grid overflow-hidden rounded-[28px] bg-[#ff6000] text-white shadow-[0_40px_70px_-40px_rgba(255,96,0,.9)] transition-transform duration-300 hover:-translate-y-1 md:grid-cols-[1.1fr_1fr]"
          >
            <span className="relative z-10 flex flex-col gap-4 p-7 md:p-10">
              <span className="v2-mono flex items-center gap-2 text-[11px] text-white/85">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                Condição especial · fechando esta semana
              </span>
              <span className="text-[clamp(2rem,4.6vw,3.8rem)] font-light leading-[0.98] tracking-[-0.045em]">
                À vista, com o kit de marketing <em className="v2-accent">bonificado</em>.
              </span>
              <span className="mt-2 inline-flex items-center gap-3 self-start rounded-full bg-white px-6 py-3 text-base font-medium text-[#161b22] transition-colors group-hover:bg-[#161b22] group-hover:text-white">
                Ver a condição especial <span aria-hidden>→</span>
              </span>
            </span>
            <span className="relative min-h-[220px]">
              <Image src="/media/commercial-kit/kit-packshot.webp" alt="" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#ff6000] via-[#ff6000]/10 to-transparent md:via-[#ff6000]/0" />
            </span>
          </Link>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <List title="Incluído" items={INCLUDED} tone="ok" />
            <List title="Não incluído sem contratação específica" items={NOT_INCLUDED} tone="muted" />
          </div>
        </div>
      </section>

      {/* aceite */}
      <section className="relative overflow-hidden bg-[#071426] text-white">
        <AcceptBlock
          title={
            <>
              Vamos <em className="v2-accent">juntos</em>?
            </>
          }
          label={`Implantação de ${brl(terms.total)}: entrada de ${brl(parcel)} e ${brl(parcel)} na contra-entrega`}
          monthly={terms.monthly}
          whatsapp={terms.whatsapp}
        />
        <Footer />
      </section>
    </main>
  );
}

export function Footer() {
  return (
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
