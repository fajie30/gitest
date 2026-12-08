import type { Level, AddSkillFormProps, Skill } from "../types/skill";
import { useState } from "react";

export default function SkillForm({ onAdd, level }: AddSkillFormProps) {
  const [inputSkill, setInputSkill] = useState<Skill>({
    name: "",
    level: "beginner" as Level,
  });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const success = onAdd(inputSkill);
    if (success) {
      setInputSkill({
        name: "",
        level: "beginner" as Level,
      });
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Skill name"
        value={inputSkill.name}
        onChange={(e) =>
          setInputSkill({
            ...inputSkill,
            name: e.target.value,
          })
        }
      />
      <select
        value={inputSkill.level}
        onChange={(e) =>
          setInputSkill({
            ...inputSkill,
            level: e.target.value as Level,
          })
        }
      >
        {level.map((lvl) => (
          <option key={lvl} value={lvl}>
            {lvl}
          </option>
        ))}
      </select>
      <button type="submit">Add Skill</button>
    </form>
  );
}
