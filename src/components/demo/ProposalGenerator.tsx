"use client";

import { useMemo, useState } from "react";
import { Btn, FieldLabel, Segmented, Tag } from "@/components/ui/primitives";
import { PRICE_TABLES, RESIDUES, SERVICES, type Residue } from "@/data/pricing";
import { ROLES } from "@/data/demo";
import { buildProposal, type Crew } from "@/lib/proposal";
import { MODALITY } from "@/lib/labels";
import { brl2, num } from "@/lib/format";
import type { Modality, Role } from "@/lib/types";

export type ProposalPreset = {
  clientId?: string;
  service?: string;
  setting?: "offshore" | "onshore";
  modality?: Modality;
  volumeM3?: number;
  residue?: Residue;
  days?: number;
  crew?: Crew;
  includeReport?: boolean;
};

type Props = {
  preset?: ProposalPreset;
  idPrefix: string;
  compact?: boolean;
  onDraft?: (summary: { total: number; version: number; modality: Modality }) => void;
};

const DEFAULT_CREW: Crew = { supervisor: 1, tecnico_seguranca: 1, ajudante: 3, operador_hidrojato: 2 };

/* Gerador de proposta (simulação): cálculo real sobre tabela fictícia. */
export function ProposalGenerator({ preset, idPrefix, compact, onDraft }: Props) {
  const [clientId, setClientId] = useState(preset?.clientId ?? "demo-a");
  const [service, setService] = useState(preset?.service ?? "Limpeza de tanque");
  const [setting, setSetting] = useState<"offshore" | "onshore">(preset?.setting ?? "offshore");
  const [modality, setModality] = useState<Modality>(preset?.modality ?? "m3");
  const [volume, setVolume] = useState(preset?.volumeM3 ?? 200);
  const [residue, setResidue] = useState<Residue>(preset?.residue ?? "lama");
  const [days, setDays] = useState(preset?.days ?? 12);
  const [crew, setCrew] = useState<Crew>(preset?.crew ?? DEFAULT_CREW);
  const [report, setReport] = useState(preset?.includeReport ?? true);
  const [contingency, setContingency] = useState(10);

  const [version, setVersion] = useState(0);
  const [snapshot, setSnapshot] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [linked, setLinked] = useState(false);

  const table = PRICE_TABLES.find((t) => t.clientId === clientId)!;
  const result = useMemo(
    () =>
      buildProposal({
        table,
        service,
        setting,
        modality,
        volumeM3: volume,
        residue,
        days,
        crew,
        includeReport: report,
        contingencyPct: contingency,
      }),
    [table, service, setting, modality, volume, residue, days, crew, report, contingency],
  );

  const fingerprint = JSON.stringify([clientId, service, setting, modality, volume, residue, days, crew, report, contingency]);
  const dirty = version > 0 && fingerprint !== snapshot;
  const canGenerate = result.warnings.length === 0;

  const generate = () => {
    const v = version + 1;
    setVersion(v);
    setSnapshot(fingerprint);
    setLinked(false);
    onDraft?.({ total: result.total, version: v, modality });
  };

  const copySummary = async () => {
    const text = [
      `Rascunho de proposta v${version} · ${table.client} · ${service} (${setting})`,
      `Modalidade: ${MODALITY[modality]}`,
      ...result.lines.map((l) => `- ${l.description}: ${num(l.qty)} ${l.unit} × ${brl2(l.unitPrice)} = ${brl2(l.total)}`),
      `Total: ${brl2(result.total)}`,
      "Simulação com tabela fictícia. Sujeito a revisão comercial.",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const setRole = (role: Role, v: number) => setCrew((c) => ({ ...c, [role]: Math.max(0, Math.min(12, v)) }));
  const id = (s: string) => `${idPrefix}-${s}`;

  return (
    <div className={`grid gap-6 ${compact ? "" : "lg:grid-cols-12"}`}>
      <form className={`flex flex-col gap-4 rounded-lg border border-line bg-surface p-5 ${compact ? "" : "lg:col-span-5"}`} onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <FieldLabel htmlFor={id("client")}>Cliente</FieldLabel>
            <select id={id("client")} className="field" value={clientId} onChange={(e) => setClientId(e.target.value)}>
              {PRICE_TABLES.map((t) => (
                <option key={t.clientId} value={t.clientId}>
                  {t.client}
                </option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel htmlFor={id("setting")}>Cenário</FieldLabel>
            <select id={id("setting")} className="field" value={setting} onChange={(e) => setSetting(e.target.value as "offshore" | "onshore")}>
              <option value="offshore">Offshore</option>
              <option value="onshore">Onshore</option>
            </select>
          </div>
        </div>
        <div>
          <FieldLabel htmlFor={id("service")}>Serviço</FieldLabel>
          <select id={id("service")} className="field" value={service} onChange={(e) => setService(e.target.value)}>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <span className="label-mono mb-1.5 block text-muted">Modalidade</span>
          <Segmented<Modality>
            label="Modalidade"
            value={modality}
            onChange={setModality}
            options={[
              { id: "m3", label: "Por m³" },
              { id: "diaria", label: "Diária" },
              { id: "lump_sum", label: "Lump sum" },
            ]}
          />
        </div>

        {(modality === "m3" || modality === "lump_sum") && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel htmlFor={id("vol")}>Volume estimado (m³)</FieldLabel>
              <input id={id("vol")} type="number" min={0} step={0.5} className="field" value={volume} onChange={(e) => setVolume(Math.max(0, Number(e.target.value) || 0))} />
            </div>
            <div>
              <FieldLabel htmlFor={id("res")}>Resíduo</FieldLabel>
              <select id={id("res")} className="field" value={residue} onChange={(e) => setResidue(e.target.value as Residue)}>
                {(Object.keys(RESIDUES) as Residue[]).map((r) => (
                  <option key={r} value={r}>
                    {RESIDUES[r]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {(modality === "diaria" || modality === "lump_sum") && (
          <>
            <div>
              <FieldLabel htmlFor={id("days")}>Dias de operação</FieldLabel>
              <input id={id("days")} type="number" min={1} max={120} className="field" value={days} onChange={(e) => setDays(Math.max(0, Math.min(120, Number(e.target.value) || 0)))} />
            </div>
            <fieldset className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <legend className="label-mono mb-1.5 text-muted">Equipe</legend>
              {(Object.keys(ROLES) as Role[]).map((r) => (
                <label key={r} className="flex items-center justify-between gap-2 rounded-md border border-line px-2 py-1 text-sm">
                  <span className="leading-tight">{ROLES[r]}</span>
                  <input
                    type="number"
                    min={0}
                    max={12}
                    aria-label={`Quantidade de ${ROLES[r]}`}
                    className="field w-16 px-2 py-1"
                    value={crew[r] ?? 0}
                    onChange={(e) => setRole(r, Number(e.target.value) || 0)}
                  />
                </label>
              ))}
            </fieldset>
          </>
        )}

        {modality === "lump_sum" && (
          <div>
            <FieldLabel htmlFor={id("cont")}>Contingência (%)</FieldLabel>
            <input id={id("cont")} type="number" min={0} max={40} className="field" value={contingency} onChange={(e) => setContingency(Math.max(0, Math.min(40, Number(e.target.value) || 0)))} />
          </div>
        )}

        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input type="checkbox" checked={report} onChange={(e) => setReport(e.target.checked)} className="h-5 w-5 accent-[var(--slog-orange)]" />
          Incluir relatório técnico e certificado
        </label>

        <Btn variant="primary" onClick={generate} disabled={!canGenerate}>
          {version === 0 ? "Gerar rascunho" : dirty ? `Gerar revisão v${version + 1}` : `Rascunho v${version} gerado`}
        </Btn>
        {!canGenerate && (
          <p className="text-sm text-alert" role="alert">
            {result.warnings.join(" ")}
          </p>
        )}
      </form>

      {/* documento */}
      <article
        aria-label="Rascunho de proposta"
        className={`theme-light flex flex-col rounded-lg border border-line bg-white p-6 text-carbon shadow-[0_30px_60px_-30px_rgba(7,20,38,0.45)] md:p-8 ${compact ? "" : "lg:col-span-7"}`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
          <div>
            <span className="label-mono text-muted">Proposta comercial · rascunho</span>
            <h3 className="mt-1 text-xl font-semibold tracking-tight">{service}</h3>
            <p className="text-sm text-muted">
              {table.client} · {setting === "offshore" ? "Offshore" : "Onshore"} · {MODALITY[modality]}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Tag tone={version === 0 ? "neutral" : dirty ? "warn" : "accent"}>
              {version === 0 ? "Não gerado" : dirty ? `v${version} desatualizado` : `v${version} · em revisão`}
            </Tag>
            <span className="label-mono text-muted">Validade 15 dias</span>
          </div>
        </div>

        <div className="scroll-x">
          <table className="mt-4 w-full min-w-[440px] text-sm">
            <caption className="sr-only">Itens da proposta</caption>
            <thead>
              <tr className="label-mono text-left text-muted">
                <th scope="col" className="py-2 font-normal">Item</th>
                <th scope="col" className="py-2 text-right font-normal">Qtd.</th>
                <th scope="col" className="py-2 text-right font-normal">Unitário</th>
                <th scope="col" className="py-2 text-right font-normal">Total</th>
              </tr>
            </thead>
            <tbody>
              {result.lines.map((l) => (
                <tr key={l.description} className="border-t border-line align-top">
                  <td className="py-2 pr-3">{l.description}</td>
                  <td className="py-2 text-right tabular-nums">
                    {num(l.qty)} {l.unit}
                  </td>
                  <td className="py-2 text-right tabular-nums">{brl2(l.unitPrice)}</td>
                  <td className="py-2 text-right font-medium tabular-nums">{brl2(l.total)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-carbon">
                <th scope="row" colSpan={3} className="py-3 text-left font-semibold">
                  Total estimado (sem impostos)
                </th>
                <td className="py-3 text-right text-lg font-semibold tabular-nums">{brl2(result.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {result.internalReference && (
          <details className="mt-2 rounded-md bg-[#f1f3f5] p-3 text-sm">
            <summary className="min-h-9 cursor-pointer font-medium">Composição interna de referência (não vai ao cliente)</summary>
            <ul className="mt-2 flex flex-col gap-1">
              {result.internalReference.lines.map((l) => (
                <li key={l.description} className="flex justify-between gap-3">
                  <span className="text-muted">{l.description}</span>
                  <span className="tabular-nums">{brl2(l.total)}</span>
                </li>
              ))}
              <li className="flex justify-between gap-3 border-t border-line pt-1">
                <span>Subtotal + contingência {contingency}%</span>
                <span className="tabular-nums">
                  {brl2(result.internalReference.subtotal)} + {brl2(result.internalReference.contingency)}
                </span>
              </li>
            </ul>
          </details>
        )}

        <ul className="mt-4 flex flex-col gap-1 text-xs text-muted">
          {result.assumptions.map((a) => (
            <li key={a}>· {a}</li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <Btn onClick={copySummary} disabled={version === 0}>
            {copied ? "Resumo copiado" : "Copiar resumo"}
          </Btn>
          <Btn onClick={() => setLinked(true)} disabled={version === 0 || dirty}>
            {linked ? "Vinculada à operação (simulação)" : "Vincular a uma operação"}
          </Btn>
          <Btn disabled title="Exportação em PDF com o modelo validado pela SLOG CLEAN: etapa futura">
            PDF no modelo SLOG (futuro)
          </Btn>
        </div>
        {version === 0 && <p className="mt-2 text-xs text-muted">Gere o rascunho para liberar as ações.</p>}
      </article>
    </div>
  );
}
