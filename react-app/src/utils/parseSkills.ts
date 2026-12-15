import { SkillSchema, type SkillType } from "../types/skill";

// Model output is untrusted: strip code fences, parse, then validate the shape.
export function parseSkills(raw: string): SkillType[] | null {
  const cleaned = raw.replace(/```(?:json)?/g, "").trim();
  try {
    const result = SkillSchema.array().safeParse(JSON.parse(cleaned));
    return result.success ? result.data : null;
  } catch {
    return null; // not valid JSON at all
  }
}
