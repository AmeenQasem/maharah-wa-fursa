import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AppShell } from "@/components/layouts/AppShell";
import { supabase } from "@/integrations/supabase/client";
import { fetchMyRoles } from "@/services/supabase/roles";
import { safeRedirect } from "@/features/authentication/redirect";

/**
 * Gate for every signed-in page. Client-only (session lives in browser storage).
 * Data protection itself is enforced by RLS policies in the database.
 */
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) {
      throw redirect({ to: "/auth/login", search: { redirect: location.href } });
    }
    const roles = await fetchMyRoles(data.user.id);
    if (roles.length === 0 && location.pathname !== "/onboarding") {
      throw redirect({ to: "/onboarding", search: { redirect: safeRedirect(location.href) } });
    }
    return { user: data.user, roles };
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const { user, roles } = Route.useRouteContext();
  return (
    <AppShell roles={roles} email={user.email ?? ""}>
      <Outlet />
    </AppShell>
  );
}
