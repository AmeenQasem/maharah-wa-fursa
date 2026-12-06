import {
  BarChart3,
  BadgeCheck,
  Briefcase,
  Building2,
  ClipboardCheck,
  LayoutDashboard,
  Route as RouteIcon,
  type LucideIcon,
} from "lucide-react";
import type { AppRole } from "@/types/roles";

export type ModulePath =
  | "/dashboard"
  | "/assessment"
  | "/learning-path"
  | "/competency-profile"
  | "/opportunities"
  | "/employer"
  | "/impact";

export interface AppModule {
  key: "dashboard" | "assessment" | "learning" | "profile" | "matching" | "employer" | "impact";
  path: ModulePath;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Roles allowed to open this module in the app shell. */
  roles: AppRole[];
  /** Whether it is one of the five core platform modules. */
  core: boolean;
}

/** Single source of truth for navigation, landing preview and dashboard tiles. */
export const MODULES: AppModule[] = [
  { key: "dashboard", path: "/dashboard", title: "لوحتي", description: "نقطة انطلاق رحلتك على المنصة.", icon: LayoutDashboard, roles: ["job_seeker", "employer", "admin"], core: false },
  { key: "assessment", path: "/assessment", title: "تقييم المهارات", description: "قيّم مهاراتك الحالية، وحلّل سيرتك الذاتية، وحدّد الفجوات بينها وبين متطلبات السوق.", icon: ClipboardCheck, roles: ["job_seeker", "admin"], core: true },
  { key: "learning", path: "/learning-path", title: "المسار التعليمي", description: "توصيات تعلّم مخصّصة ومهام عملية تسدّ الفجوات التي تم تحديدها.", icon: RouteIcon, roles: ["job_seeker", "admin"], core: true },
  { key: "profile", path: "/competency-profile", title: "ملف الكفاءة الموثّق", description: "وثّق مهاراتك وإنجازاتك وأدلتك العملية في ملف واحد يمكن مشاركته.", icon: BadgeCheck, roles: ["job_seeker", "admin"], core: true },
  { key: "matching", path: "/opportunities", title: "مطابقة الفرص", description: "فرص عمل ومشاريع حرة تُطابق كفاءاتك وتفضيلاتك مع شرح واضح لسبب المطابقة.", icon: Briefcase, roles: ["job_seeker", "admin"], core: true },
  { key: "employer", path: "/employer", title: "لوحة جهات العمل", description: "انشر الفرص واكتشف المرشحين المناسبين بناءً على كفاءات موثّقة.", icon: Building2, roles: ["employer", "admin"], core: true },
  { key: "impact", path: "/impact", title: "أثر المنصة", description: "مؤشرات عامة عن أثر المنصة في سد فجوة المهارات.", icon: BarChart3, roles: ["job_seeker", "employer", "admin"], core: false },
];

export const CORE_MODULES = MODULES.filter((m) => m.core);
export function modulesForRoles(roles: AppRole[]) {
  return MODULES.filter((m) => m.roles.some((r) => roles.includes(r)));
}

export function getModule(key: AppModule["key"]): AppModule {
  const module = MODULES.find((item) => item.key === key);
  if (!module) throw new Error(`Module not registered: ${key}`);
  return module;
}

export function canAccessModule(roles: AppRole[], path: ModulePath): boolean {
  return MODULES.some((item) => item.path === path && item.roles.some((role) => roles.includes(role)));
}
