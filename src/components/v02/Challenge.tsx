"use client";

import { CurtainSequence, type CurtainShot } from "@/components/v02/CurtainSequence";

/* ============================================================
   CHAPTER 02 · O DESAFIO
   Diagnóstico das duas reuniões (04/12 com a liderança e 08/12 com o
   time) em quatro pontos. Cada um aparece uma vez na página: os
   capítulos seguintes mostram a resposta, não repetem o problema.
   Fotos: as quatro imagens ilustrativas aprovadas da hero.
   ============================================================ */
const SHOTS: CurtainShot[] = [
  {
    still: "/media/v02/shot-offshore.webp",
    loop: "/media/v02/shot-offshore.mp4",
    focus: "70% 50%",
    focusMobile: "72% 50%",
    shade: 0.1,
    kicker: "Informação distribuída",
    title: ["Cada ferramenta sabe ", "uma parte", "."],
    support: "Forms, planilhas, scripts e o painel de alocação funcionam, mas não conversam. A mesma informação é digitada mais de uma vez.",
    cotaA: "Forms · Sheets · Apps Script",
    cotaB: "Painel de alocação · documentos",
  },
  {
    still: "/media/v02/shot-equipe.webp",
    loop: "/media/v02/shot-equipe.mp4",
    focus: "62% 50%",
    focusMobile: "60% 50%",
    shade: 0.18,
    kicker: "Composição de equipes",
    title: ["Montar a equipe ", "certa", " leva tempo."],
    support: "Fila, folgas, funções e validade de certificados conferidas à mão, com ligações para saber quem pode embarcar.",
    cotaA: "Fila operacional",
    cotaB: "Folgas · funções · NR · ASO",
  },
  {
    still: "/media/v02/shot-tanque.webp",
    loop: "/media/v02/shot-tanque.mp4",
    focus: "80% 50%",
    focusMobile: "86% 50%",
    shade: 0.08,
    kicker: "Registros manuais",
    title: ["O campo ainda ", "escreve", " à mão."],
    support: "RDO, evidências e certificados de serviço montados manualmente, muitas vezes a bordo e sem sinal.",
    cotaA: "RDO diário",
    cotaB: "Horários · stand-by · fotos",
  },
  {
    still: "/media/v02/shot-hidrojateamento.webp",
    loop: "/media/v02/shot-hidrojateamento.mp4",
    focus: "47% 50%",
    focusMobile: "82% 50%",
    shade: 0.32,
    kicker: "Dependência de pessoas",
    title: ["A medição depende de ", "quem sabe", "."],
    support: "Consolidar serviços, horas e pendências para o boletim de medição exige conferência manual e o conhecimento de poucas pessoas.",
    cotaA: "Boletim de medição",
    cotaB: "Prazos · pendências · RT",
  },
];

export function Challenge() {
  return (
    <CurtainSequence
      id="desafio"
      labelledBy="desafio-title"
      shots={SHOTS}
      intro={
        <div className="relative flex h-[100svh] min-h-[600px] items-center overflow-hidden bg-[#071426]">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_70%_at_85%_20%,rgba(8,44,156,.55),transparent_65%)]" />
          <div className="relative mx-auto w-full max-w-[1440px] px-5 md:px-10">
            <p className="v2-mono flex items-center gap-3 text-xs text-white/60">
              <span className="text-white">02</span>
              <span aria-hidden className="h-px w-8 bg-white/40" />O desafio
            </p>
            <h2 id="desafio-title" className="mt-6 max-w-[14ch] text-balance text-[clamp(2.8rem,7.4vw,7.4rem)] font-light leading-[0.95] tracking-[-0.045em]">
              A inteligência já existe. <em className="v2-accent">Precisamos conectá-la.</em>
            </h2>
            <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-white/70">
              A SLOG CLEAN já tem processos, ferramentas próprias e conhecimento de operação. O desafio é ligar essas informações, acabar com a redigitação e tirar o peso de quem hoje consolida tudo à mão.
            </p>
            <p className="v2-mono mt-10 flex items-center gap-2 text-[11px] text-white/50">
              <span aria-hidden className="inline-block h-4 w-px animate-pulse bg-white/60" />
              Role para ver os quatro pontos
            </p>
          </div>
        </div>
      }
    />
  );
}
