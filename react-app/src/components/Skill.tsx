import type { Skill } from "../types/skill";
export default function Skill({ skill }: { skill: Skill }) {
  return (
    <div>
      <strong>{skill.name}</strong> - {skill.level}
    </div>
  );
}
