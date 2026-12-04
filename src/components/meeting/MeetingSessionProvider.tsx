"use client";

import type { ReactNode } from "react";
import { MeetingSessionContext, useMeetingSessionState } from "@/lib/useMeetingSession";

export function MeetingSessionProvider({ children }: { children: ReactNode }) {
  const api = useMeetingSessionState();
  return <MeetingSessionContext.Provider value={api}>{children}</MeetingSessionContext.Provider>;
}
