import { createFileRoute } from "@tanstack/react-router";
import { getModule } from "@/config/modules";
import { pageMeta } from "@/config/metadata";
import { AssessmentPage } from "./-components/AssessmentPage";

const mod = getModule("assessment");

export const Route = createFileRoute("/_authenticated/_seeker/assessment")({
  head: () => ({ meta: pageMeta(`${mod.title} | مهارة وفرصة`, mod.description) }),
  component: AssessmentPage,
});
