import { useId, useState } from "react";
import { Search } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { canonicalSkill, CATEGORY_LABELS, type CandidateSkill } from "./schema";
import { manualPickerSkill, searchCommonSkills } from "./common-skills";

export function ManualSkillsPicker({ skills, onChange, disabled = false }: {
  skills: CandidateSkill[]; onChange: (skills: CandidateSkill[]) => void; disabled?: boolean;
}) {
  const [search, setSearch] = useState("");
  const id = useId();
  const matches = searchCommonSkills(search);
  return <section aria-label="اختيار المهارات يدوياً" className="mt-4 border-t border-border pt-4">
    <div className="relative">
      <Search aria-hidden="true" className="pointer-events-none absolute start-3 top-3 size-4 text-muted-foreground" />
      <Input aria-label="البحث عن مهارة" placeholder="ابحث عن مهارة…" value={search} onChange={(e) => setSearch(e.target.value)} className="ps-9" disabled={disabled} />
    </div>
    <ul className="mt-3 grid max-h-64 gap-1 overflow-y-auto" aria-label="المهارات الشائعة">
      {matches.map((skill, i) => {
        const key = canonicalSkill(skill.name);
        const existing = skills.find((s) => canonicalSkill(s.name) === key);
        return <li key={key} className="flex min-h-11 items-center gap-3 px-1">
          <Checkbox id={`${id}-${i}`} checked={Boolean(existing)} disabled={disabled}
            onCheckedChange={(checked) => onChange(checked === true
              ? existing ? skills : [...skills, manualPickerSkill(skill)]
              : skills.filter((s) => canonicalSkill(s.name) !== key))} />
          <label htmlFor={`${id}-${i}`} className="flex flex-1 cursor-pointer flex-wrap items-center justify-between gap-2 text-sm">
            <span dir="auto">{skill.name}</span><span className="text-xs text-muted-foreground">{CATEGORY_LABELS[skill.category]}</span>
          </label>
        </li>;
      })}
    </ul>
    {!matches.length && <p className="mt-3 text-sm text-muted-foreground">لا توجد مهارات مطابقة للبحث. يمكنك إضافة مهارة يدوياً.</p>}
  </section>;
}