import { Chapter } from "@/components/ui/Chapter";
import { PhotoBand } from "@/components/ui/Parallax";
import { MEDIA } from "@/content/media";

/* 06 · ETAPAS · construção por etapas, sem valores. Tudo a validar no discovery. */
const STAGES = [
  {
    n: "1",
    name: "O núcleo",
    items: ["Quem está onde e escala", "Propostas", "Operações e OS diárias", "Relatórios", "Treinamentos (base)", "Conferência de receita (básica)"],
    done: "Uma operação piloto percorrida do pedido ao relatório, com as regras aprovadas por vocês.",
    note: "É a prioridade que apareceu na conversa.",
  },
  {
    n: "2",
    name: "Equipamentos e estoque",
    items: ["TAG e inventário", "Manutenção preventiva", "Estoque mínimo", "Compras e consumo"],
    done: "Saída, retorno e manutenção rastreados. Integração de compras só se for viável.",
  },
  {
    n: "3",
    name: "Resultado do negócio",
    items: ["Medição avançada", "Custos e margem", "Administrativo", "Documentação para auditoria"],
    done: "Custos conciliados com fonte autorizada, validados por financeiro e QHSE.",
  },
  {
    n: "4",
    name: "Inteligência avançada",
    items: ["Assistente por voz", "Automações", "Integrações"],
    done: "Respostas rastreáveis e revisão humana. Nenhuma ação crítica sozinha.",
  },
];

export function Stages() {
  return (
    <>
      {MEDIA.technicalDetail && (
        <PhotoBand src={MEDIA.technicalDetail} className="!min-h-[56svh]">
          <p className="font-display max-w-[14ch] text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.96] text-white">Uma etapa de cada vez.</p>
        </PhotoBand>
      )}
      <Chapter id="etapas" theme="white" title="Valor desde a primeira etapa." lead="Uma proposta de caminho, para ajustar depois do discovery. Sem prazos nem valores nesta conversa.">
        <ol className="grid gap-4 lg:grid-cols-4">
          {STAGES.map((s, i) => (
            <li
              key={s.n}
              className={`relative flex flex-col gap-5 overflow-hidden rounded-2xl p-6 ${i === 0 ? "bg-slog-blue text-white" : "border border-line bg-industrial-white"}`}
            >
              <span aria-hidden className={`font-display absolute -right-2 -top-6 text-[9rem] leading-none ${i === 0 ? "text-white/15" : "text-ink/[0.06]"}`}>
                {s.n}
              </span>
              <span className={`label-mono ${i === 0 ? "text-white/80" : "text-muted"}`}>Etapa {s.n}</span>
              <h3 className="font-display relative text-2xl leading-tight">{s.name}</h3>
              <ul className="relative flex flex-col gap-1.5 text-sm">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span aria-hidden className="text-slog-orange">■</span>
                    {it}
                  </li>
                ))}
              </ul>
              <p className={`relative mt-auto border-t pt-4 text-sm leading-relaxed ${i === 0 ? "border-white/25 text-white/85" : "border-line text-muted"}`}>
                <strong className={i === 0 ? "text-white" : "text-foreground"}>Pronto quando:</strong> {s.done}
              </p>
              {s.note && <p className="relative text-sm font-semibold">{s.note}</p>}
            </li>
          ))}
        </ol>
      </Chapter>
    </>
  );
}
