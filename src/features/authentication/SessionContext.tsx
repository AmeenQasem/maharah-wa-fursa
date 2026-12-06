import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { RECOVERY_USER_KEY, recoveryUserForEvent, refreshIdentity } from "./session";

const SessionContext = createContext<{ user: User | null; loading: boolean; recovery: boolean }>({ user: null, loading: true, recovery: false });
export function AuthSessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [recovery, setRecovery] = useState(false);
  const identity = useRef<string | null>(null);
  const queryClient = useQueryClient();
  const router = useRouter();
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      setLoading(false);
      try {
        const recoveryUser = recoveryUserForEvent(event, nextUser?.id ?? null, window.sessionStorage.getItem(RECOVERY_USER_KEY));
        if (recoveryUser) window.sessionStorage.setItem(RECOVERY_USER_KEY, recoveryUser);
        else window.sessionStorage.removeItem(RECOVERY_USER_KEY);
        setRecovery(recoveryUser !== null);
      } catch {
        // Storage can be unavailable; the fresh recovery event still works in this tab.
        if (event === "PASSWORD_RECOVERY") setRecovery(true);
        else if (event === "SIGNED_OUT" || event === "USER_UPDATED") setRecovery(false);
      }
      const previous = identity.current;
      identity.current = nextUser?.id ?? null;
      // Never await another auth call here: SDK dispatch holds its auth lock.
      void refreshIdentity({ event, previousId: previous, nextId: nextUser?.id ?? null,
        cancel: () => queryClient.cancelQueries(), clear: () => queryClient.clear(),
        invalidateRouter: () => router.invalidate(), invalidateQueries: () => queryClient.invalidateQueries(),
      }).catch((error: unknown) => console.error("Session route refresh failed", error));
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient, router]);
  return <SessionContext.Provider value={{ user, loading, recovery }}>{children}</SessionContext.Provider>;
}
export function useAuthSession() { return useContext(SessionContext); }
