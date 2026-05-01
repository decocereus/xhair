import {
  createContext,
  type PropsWithChildren,
  use,
  useMemo,
  useState
} from "react";
import { appConfig } from "@/config/appConfig";

export type SessionPhase = "new" | "scanning" | "preview" | "paid";

export type SessionState = {
  phase: SessionPhase;
  scanCompleted: boolean;
  previewCount: number;
  isPaid: boolean;
};

type SessionContextValue = {
  session: SessionState;
  startScan: () => void;
  completeScan: () => void;
  unlockPreview: () => void;
  resetPreview: () => void;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<SessionState>({
    phase: "new",
    scanCompleted: false,
    previewCount: appConfig.onboardingPreviewCount,
    isPaid: false
  });

  const value = useMemo<SessionContextValue>(
    () => ({
      session,
      startScan: () => {
        setSession((current) => ({
          ...current,
          phase: "scanning"
        }));
      },
      completeScan: () => {
        setSession((current) => ({
          ...current,
          phase: "preview",
          scanCompleted: true
        }));
      },
      unlockPreview: () => {
        setSession((current) => ({
          ...current,
          phase: "paid",
          isPaid: true
        }));
      },
      resetPreview: () => {
        setSession({
          phase: "new",
          scanCompleted: false,
          previewCount: appConfig.onboardingPreviewCount,
          isPaid: false
        });
      }
    }),
    [session]
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

export function useSession() {
  const value = use(SessionContext);

  if (!value) {
    throw new Error("useSession must be used inside SessionProvider");
  }

  return value;
}
