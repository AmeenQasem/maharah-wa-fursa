import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { canAccessModule } from "@/config/modules";

/** Job-seeker modules. Employers are sent back to their dashboard. */
export const Route = createFileRoute("/_authenticated/_seeker")({
  beforeLoad: ({ context }) => {
    if (!canAccessModule(context.roles, "/assessment")) {
      throw redirect({ to: "/dashboard" });
    }
  },
  component: Outlet,
});
