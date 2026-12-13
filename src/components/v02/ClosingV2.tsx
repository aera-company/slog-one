"use client";

import Image from "next/image";
import Link from "next/link";
import { Accent } from "@/components/v02/ui";
import { SymbolMark } from "@/components/commercial/SymbolMark";
import { openDiscovery } from "@/components/v02/Immersion";
import { openFilm } from "@/components/v02/FilmModal";

/* ============================================================
   CHAPTER 06 · NEXT STEPS
   Da visão à implementação. Status só com o que está registrado até
   13/12/2026: reuniões de 04/12 e 08/12 feitas, mapeamento do Anderson
   e planilhas recebidos. Nada de contratação ou desenvolvimento marcado
   como iniciado sem confirmação.
   ============================================================ */
type Status = "andamento" | "iniciar";
const STEPS: { t: string; d: string; s: Status }[] = [
  { t: "Alinhamento e formalização do escopo inicial", d: "Proposta apresentada. Formalização pendente.", s: "andamento" },
  { t: "Recebimento e validação dos acessos e materiais", d: "Forms, escala, fila, RDO e planilha de operações recebidos. Apps Script e painel de alocação pendentes.", s: "andamento" },
  { t: "Auditoria das ferramentas e integrações existentes", d: "Leitura inicial das planilhas feita. Scripts e painel dependem de acesso.", s: "andamento" },
  { t: "Arquitetura técnica e regras de negócio", d: "Fila, numeração, validades e permissões definidas com o time.", s: "iniciar" },
  { t: "Desenvolvimento da Fase 01", d: "Operational Flow, com entregas curtas para acompanhamento.", s: "iniciar" },
  { t: "Homologação com a equipe SLOG", d: "Casos reais percorridos com Anderson, Pedro e a operação.", s: "iniciar" },
];

const DONE = ["Reunião com a liderança · 04/12", "Reunião com o time · 08/12", "Mapeamento funcional do Anderson", "Planilhas operacionais recebidas"];

export function ClosingV2() {
  return (
    <section id="proximos-passos" aria-labelledby="proximos-title" className="theme-dark relative overflow-hidden bg-[#071426] text-[#f4f5f6]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_100%_0%,rgba(8,44,156,.5),transparent_60%)]" />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-24 md:px-10 md:pt-28">
        <p className="v2-mono flex items-center gap-3 text-xs text-white/60">
          <span className="text-white">06</span>
          <span aria-hidden className="h-px w-8 bg-white/40" />
          Next steps
        </p>
        <h2 id="proximos-title" className="mt-6 max-w-[14ch] text-balance text-[clamp(2.6rem,6.4vw,6.2rem)] font-light leading-[0.98] tracking-[-0.04em]">
          Da visão à <Accent>implementação</Accent>.
        </h2>

        <div className="mt-8 flex flex-wrap gap-2" aria-label="Já feito">
          {DONE.map((x) => (
            <span key={x} className="v2-mono flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-[11px] text-white/75">
              <span aria-hidden className="text-[#7fd6a4]">✓</span>
              {x}
            </span>
          ))}
        </div>

        <ol className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3" aria-label="Próximos passos">
          {STEPS.map((s, i) => (
            <li key={s.t} className="flex flex-col gap-3 border-t border-white/25 pt-5">
              <span className="v2-mono flex items-center justify-between gap-2 text-[11px]">
                <span className="text-white/60">{String(i + 1).padStart(2, "0")}</span>
                <span className={`flex items-center gap-2 rounded-full px-2.5 py-0.5 ${s.s === "andamento" ? "bg-[#ff6000] text-white" : "border border-white/25 text-white/60"}`}>
                  {s.s === "andamento" ? "Em andamento" : "A iniciar"}
                </span>
              </span>
              <h3 className="text-xl leading-tight tracking-[-0.02em]">{s.t}</h3>
              <p className="text-sm leading-relaxed text-white/65">{s.d}</p>
            </li>
          ))}
        </ol>

        {/* acessos secundários */}
        <div className="mt-14 grid gap-3 md:grid-cols-3">
          <button type="button" onClick={openDiscovery} className="group flex items-center justify-between gap-4 rounded-[20px] border border-white/15 bg-white/[0.05] p-5 text-left transition-colors hover:bg-white/[0.1]">
            <span>
              <span className="v2-mono block text-[11px] text-white/55">Área de trabalho</span>
              <span className="mt-1 block text-lg">Project Discovery</span>
            </span>
            <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </button>
          <button type="button" onClick={openFilm} className="group flex items-center justify-between gap-4 rounded-[20px] border border-white/15 bg-white/[0.05] p-5 text-left transition-colors hover:bg-white/[0.1]">
            <span>
              <span className="v2-mono block text-[11px] text-white/55">Filme</span>
              <span className="mt-1 block text-lg">Assistir MEET ONE</span>
            </span>
            <span aria-hidden className="transition-transform group-hover:translate-x-1">▶</span>
          </button>
          <Link href="/condicao-comercial" id="proposta-comercial" className="group flex items-center justify-between gap-4 rounded-[20px] border border-white/15 bg-white/[0.05] p-5 text-left transition-colors hover:bg-white/[0.1]">
            <span>
              <span className="v2-mono block text-[11px] text-white/55">Acesso restrito</span>
              <span className="mt-1 block text-lg">Proposta comercial</span>
            </span>
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
              <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
            </svg>
          </Link>
        </div>

        {/* assinatura */}
        <div className="mt-20 flex flex-col items-center text-center">
          <span className="block h-24 w-24 md:h-28 md:w-28">
            <SymbolMark />
          </span>
          <p className="mt-6 text-[clamp(1.6rem,3vw,2.6rem)] font-light tracking-[-0.03em]">
            SLOG ONE<span className="text-[#ff6000]">.</span>
          </p>
          <p className="mt-3 text-[clamp(1rem,1.6vw,1.35rem)] font-light tracking-[-0.01em] text-white/80">
            Industrial precision. <em className="v2-accent">Human intelligence.</em>
          </p>
        </div>

        <footer className="mt-20 flex flex-col gap-6 border-t border-white/20 pt-8 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-5">
            <Image src="/brand/slog-horizontal-white.svg" alt="SLOG CLEAN SERVICES" width={130} height={58} className="h-8 w-auto" />
            <span aria-hidden className="text-white/50">
              ×
            </span>
            <Image src="/brand/aera-wordmark-white.png" alt="AERA" width={120} height={28} className="h-[15px] w-auto" />
          </div>
          <div className="v2-mono flex flex-col gap-1 text-[11px] text-white/55 md:text-right">
            <span>SLOG ONE · Executive edition · interfaces e dados demonstrativos.</span>
            <span>Imagens ilustrativas. Página não indexada.</span>
            <span className="text-white/80">Designed by AERA.</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
