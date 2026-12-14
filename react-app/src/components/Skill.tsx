import type { SkillType } from "../types/skill";
type SkillProps = {
  skill: SkillType;
  onDelete: (name: string) => void;
};

export default function Skill({ skill, onDelete }: SkillProps) {
  return (
    <div>
      <strong>{skill.name}</strong> - {skill.level}{" "}
      <button type="button" onClick={() => onDelete(skill.name)}>
        Delete
      </button>
    </div>
  );
}
