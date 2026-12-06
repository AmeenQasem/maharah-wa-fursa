import { createFileRoute } from "@tanstack/react-router";
import { ModulePlaceholder } from "@/components/shared/ModulePlaceholder";
import { getModule } from "@/config/modules";
import { pageMeta } from "@/config/metadata";

const mod = getModule("employer");

export const Route = createFileRoute("/_authenticated/_employer/employer")({
  head: () => ({ meta: pageMeta(`${mod.title} | مهارة وفرصة`, mod.description) }),
  component: () => <ModulePlaceholder icon={mod.icon} title={mod.title} description={mod.description} planned={["ملف المنشأة", "نشر فرص عمل ومشاريع", "تحديد المهارات المطلوبة لكل فرصة", "استعراض المرشحين وفق الصلاحيات"]} />,
});
