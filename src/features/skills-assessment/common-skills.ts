import { canonicalSkill, type CandidateSkill } from "./schema";

type CommonSkill = Pick<CandidateSkill, "name" | "category">;
export const COMMON_SKILLS: CommonSkill[] = [
  ...["الخياطة", "تفصيل الملابس", "أخذ المقاسات", "تصميم الأزياء", "التطريز", "الطبخ", "التصوير", "خدمة العملاء", "المبيعات", "التسويق الرقمي", "كتابة المحتوى", "المحاسبة", "إدخال البيانات"].map((name) => ({ name, category: "professional" as const })),
  ...["Excel", "Word", "PowerPoint", "Power BI", "SQL", "Python", "JavaScript", "HTML", "CSS", "React", "تصميم الجرافيك", "تصميم واجهات المستخدم"].map((name) => ({ name, category: "technical" as const })),
  ...["العربية", "الإنجليزية", "الفرنسية"].map((name) => ({ name, category: "language" as const })),
  ...["التواصل", "العمل الجماعي", "حل المشكلات", "إدارة الوقت"].map((name) => ({ name, category: "personal" as const })),
  ...["إدارة المشاريع", "قيادة الفريق", "التخطيط"].map((name) => ({ name, category: "managerial" as const })),
];

const searchKey = (text: string) => canonicalSkill(text).replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا");
export const searchCommonSkills = (query: string) => COMMON_SKILLS.filter((skill) => searchKey(skill.name).includes(searchKey(query)));
export const manualPickerSkill = (skill: CommonSkill): CandidateSkill => ({
  ...skill, level: "unspecified", source: "manual",
  evidence: "اختيار يدوي من قائمة المهارات (تصريح ذاتي).",
});