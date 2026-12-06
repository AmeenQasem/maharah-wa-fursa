import Papa from "papaparse";
import { datasetSchema } from "./contracts";

export function parseDataset(text: string, format: "json" | "csv") {
  if (text.length > 2000000) throw new Error("الملف أكبر من الحد المسموح.");
  let input: unknown;
  if (format === "json") input = JSON.parse(text);
  else {
    const result = Papa.parse<Record<string, string>>(text, { header: true, skipEmptyLines: true });
    if (result.errors.length) throw new Error("تعذّر قراءة CSV. تحقّق من الأعمدة والاقتباسات.");
    input = result.data.map((row) => ({ opportunityId: row["opportunityId"], title: row["title"], description: row["description"], requiredSkills: JSON.parse(row["requiredSkills"] ?? "[]"), preferredSkills: JSON.parse(row["preferredSkills"] ?? "[]"), experienceRequirements: row["experienceRequirements"], sector: row["sector"], employmentType: row["employmentType"] }));
  }
  return datasetSchema.parse(input);
}