import type { SkillType } from "../types/skill";
export default function Skill({ skill }: { skill: SkillType }) {
  return (
    <div>
      <strong>{skill.name}</strong> - {skill.level}
    </div>
  );
}
