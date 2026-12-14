import { z } from "zod";
export const LevelSchema = z.enum(["beginner", "intermediate", "advanced"]);
export const SkillSchema = z.object({
  name: z.string().max(100),
  level: LevelSchema,
});
export type LevelType = z.infer<typeof LevelSchema>;
export type SkillType = z.infer<typeof SkillSchema>;

export type AddSkillFormProps = {
  onAdd: (skill: SkillType) => boolean;
  level: LevelType[];
};

// skill form
export type SkillFormProps = {
  inputSkill: SkillType;
  setInputSkill: React.Dispatch<React.SetStateAction<SkillType>>;
  addNewSkill: () => void;
  level: LevelType[];
};
