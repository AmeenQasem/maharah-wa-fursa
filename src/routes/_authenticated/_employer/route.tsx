import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { canAccessModule } from "@/config/modules";

/** Employer-only area. */
export const Route = createFileRoute("/_authenticated/_employer")({
  beforeLoad: ({ context }) => {
    if (!canAccessModule(context.roles, "/employer")) {
      throw redirect({ to: "/dashboard" });
    }
  },
  component: Outlet,
});
