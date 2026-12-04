"use client";

import Image from "next/image";
import { Btn, LinkBtn } from "@/components/ui/primitives";
import { exportMarkdown } from "@/components/meeting/SessionToolbar";
import { useMeetingSession } from "@/lib/useMeetingSession";
import { dataroomProgress, discoveryProgress } from "@/lib/session";

const STEPS = [
  { t: "Revisar o discovery", d: "Respostas, prioridades e responsáveis desta reunião." },
  { t: "Receber os materiais", d: "Amostras reais, anonimizadas, por canal seguro." },
  { t: "Desenhar a etapa 1", d: "Regras e fluxos validados com quem opera." },
  { t: "Proposta por etapas", d: "Escopo, critérios de aceite e cronograma." },
];

/* 08 · PRÓXIMOS PASSOS · fecho no degradê da marca (manual SLOG CLEAN) */
export function Closing() {
  const { session } = useMeetingSession();
  const d = discoveryProgress(session);
  const r = dataroomProgress(session);
  return (
    <section
      id="fechamento"
      aria-labelledby="fechamento-title"
      className="theme-blue relative overflow-hidden text-white"
      style={{ background: "linear-gradient(115deg, #ff6a00 0%, #c2472e 22%, #002cbc 62%, #002cbc 100%)" }}
    >
      <Image src="/brand/slog-symbol-white.svg" alt="" width={728} height={712} className="pointer-events-none absolute -bottom-24 -right-16 w-[420px] opacity-10 md:w-[620px]" />
      <div className="relative mx-auto max-w-[1240px] px-5 py-20 md:px-10 md:py-28">
        <span className="label-mono flex items-center gap-3 text-white/85">
          08 <span aria-hidden className="h-px w-8 bg-white/60" /> Próximos passos
        </span>
        <h2 id="fechamento-title" className="font-display mt-5 max-w-[14ch] text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.95]">
          Da conversa para a operação.
        </h2>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/25 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} className="flex flex-col gap-2 bg-[#0027a8] p-6">
              <span className="font-display text-4xl text-slog-orange">{i + 1}</span>
              <h3 className="text-lg font-semibold">{s.t}</h3>
              <p className="text-sm leading-relaxed text-white/80">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-5 rounded-2xl bg-white p-6 text-ink md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="font-display text-2xl">Registro desta reunião</p>
            <p className="mt-1 text-sm text-[#535e6a]" aria-live="polite">
              Perguntas {d.done}/{d.total} concluídas · Materiais {r.done}/{r.total} recebidos ou resolvidos
            </p>
          </div>
          <div className="theme-white flex flex-wrap gap-2">
            <Btn variant="primary" onClick={() => exportMarkdown(session)}>
              Exportar a reunião
            </Btn>
            <LinkBtn href="#discovery">Voltar ao discovery</LinkBtn>
          </div>
        </div>

        <footer className="mt-16 flex flex-col gap-6 border-t border-white/25 pt-8 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-4">
            <Image src="/brand/slog-horizontal-white.svg" alt="SLOG CLEAN SERVICES" width={130} height={58} className="h-8 w-auto" />
            <span aria-hidden className="h-6 w-px bg-white/40" />
            <span className="font-display italic">SLOG ONE</span>
          </div>
          <div className="flex flex-col gap-1 text-xs text-white/80 md:text-right">
            <span>Powered by AERA.</span>
            <span>Protótipo de apresentação · nome de trabalho · dados de demonstração fictícios.</span>
            <span>Os registros ficam neste navegador. Página privada, não indexada.</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
