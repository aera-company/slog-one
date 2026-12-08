"use client";

import { Accent, SectionHead } from "@/components/v02/ui";
import { useInView } from "@/components/v02/motion";

/* ============================================================
   03 · UM NÚMERO, UMA VEZ (V4)
   Integridade antes de tela. Exemplos 100% fictícios e genéricos:
   são riscos comuns em controle por planilha, não registros da SLOG.
   ============================================================ */
const RISKS = [
  { what: "O mesmo pedido com dois números de OS", ex: ["OS 0014/2026", "OS 0019/2026"] },
  { what: "Um cliente escrito de três jeitos", ex: ["Cliente Demo", "CLIENTE DEMO LTDA", "Cliente Demo Ltda."] },
  { what: "Término antes do início", ex: ["Início 07/01/2026", "Término 09/01/2025"] },
  { what: "Proposta sem data no código", ex: ["PROP-????????-0031"] },
];

const GUARDS = [
  { t: "Gerado em um só lugar", d: "Proposta e OS recebem número uma única vez, mesmo com dois pedidos no mesmo minuto." },
  { t: "Escolhido, não digitado", d: "Cliente, embarcação e local vêm do cadastro. Um nome, uma grafia." },
  { t: "Conferido na entrada", d: "Datas, campos obrigatórios e vínculo proposta ↔ OS validados antes de gravar." },
];

const ACCESS = [
  { t: "Conta da empresa", d: "Entrada com o login Google da SLOG CLEAN. Sem senha guardada em planilha." },
  { t: "Perfis por função", d: "Comercial, operações, gerência e financeiro veem e editam o que é da sua área." },
  { t: "Registro de alterações", d: "Quem mudou o quê, quando e qual era o valor anterior." },
];

export function Integrity() {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <section id="integridade" aria-labelledby="integridade-title" className="theme-white bg-background text-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          n="03"
          label="Integridade dos dados"
          title={
            <span id="integridade-title">
              Um número, <Accent>uma vez</Accent>.
            </span>
          }
          lead="Antes de qualquer tela nova, a base precisa ser confiável. Hoje parte do tempo do time vai para conferir se Forms, planilha de operações e medição dizem a mesma coisa. O SLOG ONE garante isso na entrada."
        />

        <div ref={ref} className={`v3-stagger mt-14 grid gap-4 lg:grid-cols-2 ${seen ? "is-in" : ""}`}>
          <div className="rounded-[24px] border border-line bg-[#f4f5f6] p-6 md:p-8">
            <p className="v2-mono flex items-center gap-2 text-[11px] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff6000]" />
              Comum em controle por planilha
            </p>
            <ul className="mt-6 flex flex-col border-t border-line">
              {RISKS.map((r) => (
                <li key={r.what} className="flex flex-col gap-2 border-b border-line py-4">
                  <span className="text-[17px] leading-snug">{r.what}</span>
                  <span className="flex flex-wrap gap-2">
                    {r.ex.map((e) => (
                      <span key={e} className="v2-mono rounded-full border border-[#ff6000]/40 bg-[#ff6000]/[0.06] px-3 py-1 text-[11px] text-[#a83f00]">
                        {e}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">Exemplos fictícios.</p>
          </div>

          <div className="theme-cobalt flex flex-col rounded-[24px] bg-[#082c9c] p-6 text-white md:p-8">
            <p className="v2-mono flex items-center gap-2 text-[11px] text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Com o SLOG ONE
            </p>
            <ol className="mt-6 flex flex-col border-t border-white/20">
              {GUARDS.map((g, i) => (
                <li key={g.t} className="grid grid-cols-[36px_1fr] gap-3 border-b border-white/20 py-5">
                  <span className="v2-mono pt-1 text-[11px] text-white/60">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-[clamp(1.2rem,1.8vw,1.5rem)] font-light tracking-[-0.02em]">{g.t}</span>
                    <span className="mt-1 block leading-relaxed text-white/75">{g.d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-auto pt-6 leading-relaxed text-white/80">A conferência que hoje é feita à mão, comparando abas, passa a ser garantida pelo próprio sistema.</p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {ACCESS.map((a) => (
            <div key={a.t} className="rounded-[20px] border border-line p-6">
              <p className="text-lg tracking-[-0.015em]">{a.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{a.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
