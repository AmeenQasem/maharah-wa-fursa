import { createFileRoute } from "@tanstack/react-router";
import { getModule } from "@/config/modules";
import { pageMeta } from "@/config/metadata";
import { LearningPage } from "./-components/LearningPage";

const mod = getModule("learning");

export const Route = createFileRoute("/_authenticated/_seeker/learning-path")({
  head: () => ({ meta: pageMeta(`${mod.title} | مهارة وفرصة`, mod.description) }),
  component: LearningPage,
});
