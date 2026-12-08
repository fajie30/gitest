export type Level = "beginner" | "intermediate" | "advanced";
export type Skill = {
  name: string;
  level: Level;
};
export type AddSkillFormProps = {
  onAdd: (skill: Skill) => boolean;
  level: Level[];
};

// skill form
export type SkillFormProps = {
  inputSkill: Skill;
  setInputSkill: React.Dispatch<React.SetStateAction<Skill>>;
  addNewSkill: () => void;
  level: Level[];
};
