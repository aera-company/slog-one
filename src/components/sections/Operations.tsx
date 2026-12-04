"use client";

import { useState } from "react";
import { Meter, Segmented, Tag } from "@/components/ui/primitives";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { DAILY_OS, FEATURED_OPERATION_ID, FEATURED_REMOVED_TO_DATE_M3, OPERATIONS, PROFESSIONALS, ROLES } from "@/data/demo";
import { MEDIA } from "@/content/media";
import { dateBR, num } from "@/lib/format";
import type { OsEvent } from "@/data/demo";

const KIND: Record<OsEvent["kind"], { label: string; color: string }> = {
  logistica: { label: "Logística", color: "bg-titanium" },
  seguranca: { label: "Segurança", color: "bg-warn" },
  execucao: { label: "Execução", color: "bg-slog-orange" },
  registro: { label: "Registro", color: "bg-ok" },
};

/* 08 · OPERATIONS INTELLIGENCE · operação → OSs diárias → evidências → relatório */
export function Operations() {
  const op = OPERATIONS.find((o) => o.id === FEATURED_OPERATION_ID)!;
  const team = PROFESSIONALS.filter((p) => p.operationId === op.id);
  const [day, setDay] = useState(String(DAILY_OS[DAILY_OS.length - 1].day));
  const os = DAILY_OS.find((d) => String(d.day) === day)!;

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-5 lg:col-span-4">
          <div>
            <span className="label-mono text-accent-text">{op.id}</span>
            <h3 className="mt-1 text-xl font-semibold tracking-tight">{op.unit}</h3>
            <p className="text-sm text-muted">{op.detail}</p>
          </div>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="label-mono text-muted">Execução</dt>
              <dd className="text-lg font-semibold tabular-nums">
                Dia {op.day} / {op.totalDays}
              </dd>
            </div>
            <div>
              <dt className="label-mono text-muted">Removido até hoje</dt>
              <dd className="text-lg font-semibold tabular-nums">{num(FEATURED_REMOVED_TO_DATE_M3)} m³</dd>
            </div>
          </dl>
          <div>
            <Meter value={op.day / op.totalDays} label="Prazo decorrido" />
            <div className="mt-1 flex justify-between text-xs text-muted">
              <span>Prazo decorrido</span>
              <span>{Math.round((op.day / op.totalDays) * 100)}%</span>
            </div>
          </div>
          <p className="rounded-md border border-line p-3 text-xs leading-relaxed text-muted">
            Capacidade (200 m³) e volume removido são campos separados. Volume cobrável segue o critério do contrato.
          </p>
          <div>
            <span className="label-mono text-muted">Equipe ({team.length})</span>
            <ul className="mt-2 grid gap-1 text-sm">
              {team.map((p) => (
                <li key={p.id} className="flex justify-between gap-2 border-b border-line py-1">
                  <span>{p.name}</span>
                  <span className="text-muted">{ROLES[p.role]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-8">
          <div className="rounded-lg border border-line bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-semibold">OS diária · linha do tempo</h3>
              <Segmented
                label="Dia da OS"
                value={day}
                onChange={setDay}
                options={DAILY_OS.map((d) => ({ id: String(d.day), label: `Dia ${d.day}` }))}
              />
            </div>
            <p className="mt-1 text-sm text-muted">
              {dateBR(os.date)} · {num(os.removedM3)} m³ removidos no dia
            </p>
            <ol className="mt-5 flex flex-col" aria-label={`Eventos do dia ${os.day}`}>
              {os.events.map((e, i) => (
                <li key={`${e.time}-${i}`} className="grid grid-cols-[56px_14px_1fr] gap-3">
                  <span className="pt-0.5 text-sm tabular-nums text-muted">{e.time}</span>
                  <span className="relative flex justify-center">
                    <span className={`relative z-10 mt-1.5 h-2.5 w-2.5 rounded-full ${KIND[e.kind].color}`} />
                    {i < os.events.length - 1 && <span aria-hidden className="absolute top-3 h-full w-px bg-line-strong" />}
                  </span>
                  <span className="pb-4">
                    <span className="text-sm">{e.label}</span>
                    <span className="label-mono ml-2 text-[10px] text-muted">{KIND[e.kind].label}</span>
                  </span>
                </li>
              ))}
            </ol>
            {os.note && (
              <p className="mt-1 rounded-md border border-accent/40 p-3 text-sm">
                <span className="label-mono mr-2 text-accent-text">Revisão</span>
                {os.note}
              </p>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <BeforeAfter />
            <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5">
              <h3 className="font-semibold">Documentos da operação</h3>
              <ul className="flex flex-col gap-2 text-sm">
                <DocRow label="OSs diárias" status={<Tag tone="ok">11 de 12 revisadas</Tag>} />
                <DocRow label="Evidências fotográficas" status={<Tag tone="accent">36 registros</Tag>} />
                <DocRow label="Relatório técnico" status={<Tag tone="warn">Rascunho</Tag>} />
                <DocRow label="Certificado" status={<Tag>Modelo a validar</Tag>} />
                <DocRow label="Boletim de medição" status={<Tag>Após encerramento</Tag>} />
              </ul>
              <p className="mt-auto text-xs text-muted">Contagens ilustrativas. Assinaturas e aprovações seguem o fluxo real a mapear.</p>
            </div>
          </div>

          <PhotoSlot
            subject="tank"
            asset="tank-interior.webp"
            ratio="16/9"
            caption="Interior de tanque de aço, luz industrial, fotografia arquitetônica."
            src={MEDIA.tankInterior ?? undefined}
          />
        </div>
      </div>
    </>
  );
}

function DocRow({ label, status }: { label: string; status: React.ReactNode }) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-line pb-2">
      <span>{label}</span>
      {status}
    </li>
  );
}

/* Comparativo antes/depois como ilustração esquemática (não é registro real). */
function BeforeAfter() {
  const [pos, setPos] = useState(50);
  return (
    <figure className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5">
      <figcaption className="flex items-center justify-between gap-2">
        <span className="font-semibold">Antes e depois</span>
        <Tag>Ilustração esquemática</Tag>
      </figcaption>
      <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-line bg-ink">
        <TankSection dirty={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <TankSection dirty />
        </div>
        <div aria-hidden className="absolute inset-y-0 w-px bg-slog-orange" style={{ left: `${pos}%` }} />
        <span className="label-mono absolute left-2 top-2 text-[#a3aeba]">Antes</span>
        <span className="label-mono absolute right-2 top-2 text-[#a3aeba]">Depois</span>
      </div>
      <label className="flex flex-col gap-1 text-sm">
        <span className="sr-only">Posição do comparativo</span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} className="accent-[var(--slog-orange)]" />
      </label>
      <p className="text-xs text-muted">No produto, as fotos reais do registro entram aqui, com data, OS e autor.</p>
    </figure>
  );
}

function TankSection({ dirty }: { dirty: boolean }) {
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
      <rect x="40" y="40" width="320" height="220" fill="#0c1e36" stroke="#929da8" />
      {[90, 140, 190, 240, 290, 330].map((x) => (
        <line key={x} x1={x} y1="40" x2={x} y2="260" stroke="#929da8" strokeOpacity="0.25" />
      ))}
      {dirty ? (
        <>
          <path d="M40 190 Q120 175 200 192 T360 185 V260 H40 Z" fill="#5a3b1c" fillOpacity="0.9" />
          <path d="M40 205 Q140 195 230 210 T360 200" fill="none" stroke="#7a5329" />
          {[70, 150, 260, 320].map((x) => (
            <rect key={x} x={x} y="60" width="14" height="110" fill="#5a3b1c" fillOpacity="0.35" />
          ))}
        </>
      ) : (
        <line x1="40" y1="258" x2="360" y2="258" stroke="#3ccf91" strokeOpacity="0.6" />
      )}
    </svg>
  );
}
