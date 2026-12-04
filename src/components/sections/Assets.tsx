"use client";

import { useState } from "react";
import { Meter, Tag } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { ASSETS, DEMO_TODAY } from "@/data/demo";
import { MEDIA } from "@/content/media";
import { daysBetween } from "@/lib/teamMatch";
import { brl, dateBR, num } from "@/lib/format";
import type { AssetEvent } from "@/lib/types";

const EVENT_TONE: Record<AssetEvent["kind"], "neutral" | "ok" | "accent" | "alert"> = {
  movimento: "neutral",
  manutencao: "ok",
  inspecao: "accent",
  alerta: "alert",
};
const EVENT_LABEL: Record<AssetEvent["kind"], string> = {
  movimento: "Movimento",
  manutencao: "Manutenção",
  inspecao: "Inspeção",
  alerta: "Alerta",
};

/* 10 · ASSET INTELLIGENCE · TAG, ficha, preventiva e histórico */
export function Assets() {
  const [tag, setTag] = useState(ASSETS[0].tag);
  const a = ASSETS.find((x) => x.tag === tag)!;
  const dueIn = daysBetween(DEMO_TODAY, a.nextMaintenance);
  const hoursToService = a.maintenanceEveryHours ? a.lastServiceHours + a.maintenanceEveryHours - a.hours : null;

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-12">
        <ul className="flex flex-col gap-2 lg:col-span-4" aria-label="Inventário de ativos">
          {ASSETS.map((x) => {
            const d = daysBetween(DEMO_TODAY, x.nextMaintenance);
            return (
              <li key={x.tag}>
                <button
                  type="button"
                  onClick={() => setTag(x.tag)}
                  aria-pressed={x.tag === tag}
                  className={`flex min-h-16 w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors ${
                    x.tag === tag ? "border-slog-orange bg-surface-2" : "border-line hover:bg-surface"
                  }`}
                >
                  <span>
                    <span className="label-mono block text-muted">{x.tag}</span>
                    <span className="text-sm font-medium">{x.name}</span>
                  </span>
                  {d < 0 ? <Tag tone="alert">Vencida</Tag> : d <= 14 ? <Tag tone="warn">{d} dias</Tag> : <Tag>{d} dias</Tag>}
                </button>
              </li>
            );
          })}
        </ul>

        <article className="flex flex-col gap-6 rounded-lg border border-line bg-surface p-6 lg:col-span-8" aria-live="polite">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="label-mono text-accent-text">TAG {a.tag}</span>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">{a.name}</h3>
              <p className="text-sm text-muted">
                {a.category} · {a.location}
              </p>
            </div>
            <Tag tone={a.condition === "Bom" ? "ok" : "warn"}>{a.condition}</Tag>
          </div>

          <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <dt className="label-mono text-muted">Valor de referência</dt>
              <dd className="text-xl font-semibold tabular-nums">{brl(a.value)}</dd>
            </div>
            <div>
              <dt className="label-mono text-muted">Horas de uso</dt>
              <dd className="text-xl font-semibold tabular-nums">{a.hours ? `${num(a.hours)} h` : "n/a"}</dd>
            </div>
            <div>
              <dt className="label-mono text-muted">Operações</dt>
              <dd className="text-xl font-semibold tabular-nums">{a.operations}</dd>
            </div>
            <div>
              <dt className="label-mono text-muted">Próxima preventiva</dt>
              <dd className={`text-xl font-semibold tabular-nums ${dueIn < 0 ? "text-alert" : dueIn <= 14 ? "text-warn" : ""}`}>
                {dueIn < 0 ? `${-dueIn} dias atrasada` : `em ${dueIn} dias`}
              </dd>
              <dd className="text-xs text-muted">{dateBR(a.nextMaintenance)}</dd>
            </div>
          </dl>

          {hoursToService !== null && (
            <div>
              <Meter value={1 - hoursToService / a.maintenanceEveryHours} label="Ciclo de manutenção por horas" />
              <div className="mt-1 flex justify-between text-xs text-muted">
                <span>Última revisão em {num(a.lastServiceHours)} h · ciclo de {a.maintenanceEveryHours} h</span>
                <span>{hoursToService >= 0 ? `${hoursToService} h para a próxima revisão` : `${-hoursToService} h além do ciclo`}</span>
              </div>
            </div>
          )}

          <div>
            <span className="label-mono text-muted">Histórico</span>
            <ol className="mt-3 flex flex-col gap-2">
              {a.history.map((h) => (
                <li key={`${h.date}-${h.label}`} className="grid grid-cols-[88px_1fr] items-start gap-3 border-b border-line pb-2 text-sm">
                  <span className="tabular-nums text-muted">{dateBR(h.date)}</span>
                  <span className="flex flex-wrap items-center gap-2">
                    <Tag tone={EVENT_TONE[h.kind]}>{EVENT_LABEL[h.kind]}</Tag>
                    {h.label}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          {dueIn < 0 && (
            <p className="rounded-md border border-alert/50 p-3 text-sm">
              Preventiva sem registro. No produto, o equipamento ficaria sinalizado para não seguir para nova operação antes da
              revisão, com aviso ao responsável.
            </p>
          )}
        </article>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <PhotoSlot subject="pump" asset="industrial-pump.webp" ratio="4/3" caption="Bomba e hidrojato industrial, detalhe mecânico." src={MEDIA.industrialPump ?? undefined} />
        <div className="flex flex-col justify-end gap-3 text-sm text-muted">
          <p>
            Investimentos maiores, como equipamentos fabricados sob medida, ganham ficha desde a compra: custo, fornecedor, plano
            preventivo e utilização por operação.
          </p>
          <p className="text-xs">Valores da ficha são fictícios. Inventário, TAGs e frequências reais entram pelos materiais do discovery.</p>
        </div>
      </div>
    </>
  );
}
