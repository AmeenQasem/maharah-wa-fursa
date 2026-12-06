import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/shared/ModulePlaceholder";
import { getModule } from "@/config/modules";
import { pageMeta } from "@/config/metadata";

const mod = getModule("profile");

export const Route = createFileRoute("/_authenticated/_seeker/competency-profile")({
  head: () => ({ meta: pageMeta(`${mod.title} | مهارة وفرصة`, mod.description) }),
  component: () => <ModulePlaceholder icon={mod.icon} title={mod.title} description={mod.description} planned={["توثيق المهارات بمستويات واضحة", "إرفاق أدلة عملية ومشاريع", "سجل الإنجازات", "رابط مشاركة للملف مع جهات العمل"]} />,
});
