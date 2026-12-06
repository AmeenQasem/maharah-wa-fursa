import { createFileRoute } from "@tanstack/react-router";
import { getModule } from "@/config/modules";
import { pageMeta } from "@/config/metadata";
import { OpportunitiesPage } from "./-components/OpportunitiesPage";

const mod = getModule("matching");

export const Route = createFileRoute("/_authenticated/_seeker/opportunities")({
  head: () => ({ meta: pageMeta(`${mod.title} | مهارة وفرصة`, mod.description) }),
  component: OpportunitiesPage,
});
