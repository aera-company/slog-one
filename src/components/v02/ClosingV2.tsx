"use client";

import Image from "next/image";
import { Accent } from "@/components/v02/ui";
import { Btn, LinkBtn } from "@/components/ui/primitives";
import { exportMarkdown } from "@/components/meeting/SessionToolbar";
import { useMeetingSession } from "@/lib/useMeetingSession";
import { dataroomProgress, discoveryProgress } from "@/lib/session";
import { HERO_FILM } from "@/content/heroFilm";

/* 07 · ENCERRAMENTO · retoma a imagem de abertura e fecha com próximos passos */
const STEPS = [
  { t: "Material recebido", d: "Forms, escala, fila, modelo de RDO e planilha de operações já em análise." },
  { t: "Validação com o time", d: "Anderson e Pedro conferem a ordem das etapas e as regras da fila." },
  { t: "Etapa 1 · Equipe", d: "Escala, fila, validades, convocação e números únicos, com uma convocação real como prova." },
  { t: "Próximas etapas", d: "RDO offline e curva S, depois medição e propostas, cada uma com critério de conclusão." },
];

export function ClosingV2() {
  const { session } = useMeetingSession();
  const d = discoveryProgress(session);
  const r = dataroomProgress(session);
  const shot = HERO_FILM.shots[0];

  return (
    <section id="encerramento" aria-labelledby="encerramento-title" className="theme-dark relative overflow-hidden bg-[#071426] text-[#f4f5f6]">
      <Image src={shot.still} alt="" fill sizes="100vw" className="object-cover opacity-55" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#071426] via-[#071426]/70 to-[#071426]" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-28 md:px-10 md:pt-40">
        <p className="v2-mono flex items-center gap-3 text-xs text-white/60">
          <span className="text-white">08</span>
          <span aria-hidden className="h-px w-8 bg-white/40" />
          Encerramento
        </p>
        <h2 id="encerramento-title" className="mt-6 max-w-[16ch] text-balance text-[clamp(2.6rem,6.4vw,6.2rem)] font-light leading-[0.98] tracking-[-0.04em]">
          Construindo a próxima geração da gestão <Accent>operacional</Accent>.
        </h2>
        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-white/75">
          Mais do que desenvolver um sistema, a proposta da AERA é construir uma estrutura tecnológica alinhada à realidade da SLOG CLEAN, capaz de acompanhar seu crescimento e evoluir junto com o negócio.
        </p>

        <ol className="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" aria-label="Próximos passos">
          {STEPS.map((s, i) => (
            <li key={s.t} className="flex flex-col gap-3 border-t border-white/25 pt-5">
              <span className="v2-mono flex items-center gap-2 text-[11px] text-white/60">
                {i === 0 && <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />}
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl leading-tight tracking-[-0.02em]">{s.t}</h3>
              <p className="text-sm leading-relaxed text-white/65">{s.d}</p>
            </li>
          ))}
        </ol>

        <a
          id="proposta-comercial"
          href="/condicao-comercial"
          className="group mt-14 grid overflow-hidden rounded-[24px] bg-[#082c9c] text-white shadow-[0_30px_60px_-34px_rgba(0,0,0,.8)] transition-transform duration-300 hover:-translate-y-1 md:grid-cols-[1fr_auto]"
        >
          <span className="flex flex-col gap-3 p-6 md:p-9">
            <span className="v2-mono flex items-center gap-2 text-[11px] text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
              Proposta comercial · acesso com senha
            </span>
            <span className="text-[clamp(1.8rem,3.6vw,3rem)] font-light leading-[1.02] tracking-[-0.04em]">
              Condição comercial para <em className="v2-accent">fechar</em>.
            </span>
            <span className="max-w-[52ch] leading-relaxed text-white/75">Investimento da primeira etapa, formas de pagamento, gestão mensal e aceite assinado na tela.</span>
          </span>
          <span className="flex items-center gap-4 border-t border-white/15 p-6 md:border-l md:border-t-0 md:px-10">
            <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#082c9c] transition-colors group-hover:bg-[#ff6000] group-hover:text-white">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
                <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
            <span className="text-base font-medium">Acessar condição comercial</span>
          </span>
        </a>

        <div className="mt-4 flex flex-col gap-5 rounded-[24px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="text-2xl font-light tracking-[-0.02em]">Registro da reunião</p>
            <p className="mt-1 text-sm text-white/65" aria-live="polite">
              Tópicos {d.done} de {d.total} · Materiais {r.done} de {r.total}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn variant="primary" onClick={() => exportMarkdown(session)}>
              Exportar registro da reunião
            </Btn>
            <LinkBtn href="#imersao">Voltar à imersão</LinkBtn>
          </div>
        </div>

        <footer className="mt-24 flex flex-col gap-8 border-t border-white/20 pt-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-5">
              <Image src="/brand/slog-horizontal-white.svg" alt="SLOG CLEAN SERVICES" width={130} height={58} className="h-8 w-auto" />
              <span aria-hidden className="text-white/50">
                ×
              </span>
              <Image src="/brand/aera-wordmark-white.png" alt="AERA" width={120} height={28} className="h-[15px] w-auto" />
            </div>
            <p className="text-sm text-white/70">SLOG ONE × AERA · Parceira estratégica e tecnológica</p>
            <p className="text-[clamp(1.1rem,1.8vw,1.5rem)] font-light tracking-[-0.02em] text-white">
              Industrial precision. <em className="v2-accent">Human intelligence.</em>
            </p>
          </div>
          <div className="v2-mono flex flex-col gap-1 text-[11px] text-white/55 md:text-right">
            <span>Apresentação de discovery · nome de trabalho · dados de demonstração fictícios.</span>
            <span>Imagens ilustrativas. Os registros ficam neste navegador. Página não indexada.</span>
            <span className="text-white/80">Designed by AERA.</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
