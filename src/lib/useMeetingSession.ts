"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { DATAROOM_ITEMS, INITIAL_DATAROOM, INITIAL_DISCOVERY, DEPARTMENTS, DISCOVERY_QUESTIONS } from "@/data/discovery";
import {
  STORAGE_KEY,
  createSession,
  parseSession,
  type Catalogs,
  type DataRoomEntry,
  type DiscoveryEntry,
  type ImportReport,
  type MeetingSession,
} from "@/lib/session";

export const CATALOGS: Catalogs = {
  departments: DEPARTMENTS,
  questions: DISCOVERY_QUESTIONS,
  dataroom: DATAROOM_ITEMS,
  initialDiscovery: INITIAL_DISCOVERY,
  initialDataroom: INITIAL_DATAROOM,
};

export type StorageState = "loading" | "ok" | "unavailable";

/* Sessão da reunião persistida em localStorage (versionada). Sem backend,
   sem sincronização: os dados ficam neste navegador. */
export function useMeetingSessionState() {
  const [session, setSession] = useState<MeetingSession>(() => createSession(CATALOGS, "1970-01-01T00:00:00.000Z"));
  const [storage, setStorage] = useState<StorageState>("loading");
  const [savedAt, setSavedAt] = useState<string>("");
  const ready = useRef(false);

  // carga inicial
  useEffect(() => {
    const now = new Date().toISOString();
    let next = createSession(CATALOGS, now);
    let state: StorageState = "ok";
    try {
      const probe = "__slog_one_probe__";
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const report = parseSession(JSON.parse(raw), CATALOGS, now);
        if (report.ok && report.session) next = report.session;
      }
    } catch {
      state = "unavailable";
    }
    ready.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hidratação única a partir do localStorage
    setSession(next);
    setStorage(state);
  }, []);

  // gravação
  useEffect(() => {
    if (!ready.current || storage !== "ok") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      // eslint-disable-next-line react-hooks/set-state-in-effect -- registra horário da última gravação
      setSavedAt(new Date().toISOString());
    } catch {
      setStorage("unavailable");
    }
  }, [session, storage]);

  const touch = (s: MeetingSession): MeetingSession => ({ ...s, updatedAt: new Date().toISOString() });

  const updateDiscovery = useCallback((id: string, patch: Partial<DiscoveryEntry>) => {
    setSession((s) =>
      touch({ ...s, discovery: { ...s.discovery, [id]: { ...s.discovery[id], ...patch, updatedAt: new Date().toISOString() } } }),
    );
  }, []);

  const updateDataRoom = useCallback((id: string, patch: Partial<DataRoomEntry>) => {
    setSession((s) =>
      touch({ ...s, dataroom: { ...s.dataroom, [id]: { ...s.dataroom[id], ...patch, updatedAt: new Date().toISOString() } } }),
    );
  }, []);

  const updateMeeting = useCallback((patch: Partial<MeetingSession["meeting"]>) => {
    setSession((s) => touch({ ...s, meeting: { ...s.meeting, ...patch } }));
  }, []);

  const importJson = useCallback((text: string): ImportReport => {
    let raw: unknown;
    try {
      raw = JSON.parse(text);
    } catch {
      return { ok: false, error: "O arquivo não é um JSON válido.", imported: 0, ignored: [] };
    }
    const report = parseSession(raw, CATALOGS, new Date().toISOString());
    if (report.ok && report.session) setSession(report.session);
    return report;
  }, []);

  const reset = useCallback(() => {
    setSession(createSession(CATALOGS, new Date().toISOString()));
  }, []);

  return { session, storage, savedAt, updateDiscovery, updateDataRoom, updateMeeting, importJson, reset };
}

export type MeetingSessionApi = ReturnType<typeof useMeetingSessionState>;

export const MeetingSessionContext = createContext<MeetingSessionApi | null>(null);

export function useMeetingSession(): MeetingSessionApi {
  const ctx = useContext(MeetingSessionContext);
  if (!ctx) throw new Error("useMeetingSession fora do MeetingSessionProvider");
  return ctx;
}
