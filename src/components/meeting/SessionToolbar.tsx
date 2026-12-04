"use client";

import { useRef, useState } from "react";
import { Btn } from "@/components/ui/primitives";
import { CATALOGS, useMeetingSession } from "@/lib/useMeetingSession";
import { toCsv, toJson, toMarkdown } from "@/lib/session";
import { dateTimeBR } from "@/lib/format";

function download(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function stamp() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
}

export function exportMarkdown(session: ReturnType<typeof useMeetingSession>["session"]) {
  download(`slog-one-reuniao-${stamp()}.md`, toMarkdown(session, CATALOGS, new Date().toISOString()), "text/markdown");
}

/* Barra de sessão: aviso de armazenamento local, exportações, importação
   validada, impressão de reunião e reset com confirmação. */
export function SessionToolbar() {
  const { session, storage, savedAt, importJson, reset } = useMeetingSession();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [message, setMessage] = useState<{ tone: "ok" | "alert"; text: string } | null>(null);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 2_000_000) {
      setMessage({ tone: "alert", text: "Arquivo grande demais para uma sessão (limite 2 MB)." });
      return;
    }
    const text = await file.text();
    const r = importJson(text);
    setMessage(
      r.ok
        ? { tone: "ok", text: `Sessão importada: ${r.imported} registros.${r.ignored.length ? ` ${r.ignored.length} item(ns) desconhecido(s) ignorado(s).` : ""}` }
        : { tone: "alert", text: r.error ?? "Importação recusada." },
    );
    if (fileRef.current) fileRef.current.value = "";
  };

  const print = () => {
    document.documentElement.classList.add("print-meeting");
    const done = () => {
      document.documentElement.classList.remove("print-meeting");
      window.removeEventListener("afterprint", done);
    };
    window.addEventListener("afterprint", done);
    window.print();
  };

  return (
    <div className="no-print flex flex-col gap-3 rounded-lg border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm leading-relaxed">
          {storage === "unavailable" ? (
            <span className="text-alert">
              Armazenamento local indisponível neste navegador. Os registros valem só nesta aba: exporte antes de fechar.
            </span>
          ) : (
            <>
              Registros salvos <strong>apenas neste navegador</strong>, sem sincronização.{" "}
              <span className="text-muted">{savedAt ? `Última gravação ${dateTimeBR(savedAt)}.` : "Carregando…"}</span>
            </>
          )}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => exportMarkdown(session)}>Exportar Markdown</Btn>
        <Btn onClick={() => download(`slog-one-sessao-${stamp()}.json`, toJson(session), "application/json")}>Exportar JSON</Btn>
        <Btn onClick={() => download(`slog-one-itens-${stamp()}.csv`, toCsv(session, CATALOGS), "text/csv")}>Exportar CSV</Btn>
        <Btn onClick={() => fileRef.current?.click()}>Importar JSON</Btn>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          aria-label="Selecionar arquivo JSON de sessão"
          tabIndex={-1}
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        <Btn onClick={print}>Imprimir reunião</Btn>
        <Btn variant="ghost" className="text-alert" onClick={() => dialogRef.current?.showModal()}>
          Limpar registros
        </Btn>
      </div>
      {message && (
        <p role="status" className={`text-sm ${message.tone === "ok" ? "text-ok" : "text-alert"}`}>
          {message.text}
        </p>
      )}

      <dialog data-lenis-prevent ref={dialogRef} aria-labelledby="reset-title" className="theme-light m-auto max-w-md rounded-lg bg-white p-0 text-carbon">
        <form method="dialog" className="flex flex-col gap-4 p-6">
          <h3 id="reset-title" className="text-lg font-semibold">
            Limpar todos os registros?
          </h3>
          <p className="text-sm leading-relaxed text-muted">
            Respostas, notas, responsáveis e status das perguntas e dos materiais serão apagados deste navegador. Não é possível desfazer.
            Recomendado exportar em JSON antes.
          </p>
          <div className="flex flex-wrap justify-end gap-2">
            <Btn onClick={() => download(`slog-one-sessao-${stamp()}.json`, toJson(session), "application/json")}>Exportar JSON antes</Btn>
            <Btn variant="outline" onClick={() => dialogRef.current?.close()}>
              Cancelar
            </Btn>
            <Btn
              variant="primary"
              className="!bg-alert !text-white"
              onClick={() => {
                reset();
                dialogRef.current?.close();
                setMessage({ tone: "ok", text: "Registros limpos." });
              }}
            >
              Limpar
            </Btn>
          </div>
        </form>
      </dialog>
    </div>
  );
}
