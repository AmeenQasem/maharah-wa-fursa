import { z } from "zod";

export const MIN_CV_CHARACTERS = 3;
export const MANUAL_SKILLS_MESSAGE = "لم نجد مهارات واضحة في النص. اختر مهاراتك من القائمة";

/** Unicode code points, not bytes; trimming is identical on client and server. */
export const cvCharacterCount = (text: string) => Array.from(text.trim()).length;
export const isCvTooShort = (text: string) => cvCharacterCount(text) < MIN_CV_CHARACTERS;
export const cvTextSchema = z.string().trim().max(20000).refine(
  (text) => !isCvTooShort(text),
  { message: MANUAL_SKILLS_MESSAGE },
);