import type { Skill, Level } from "../types/skill";
import { useState } from "react";

export const useSkill = () => {
  const [inputValue, setInputValue] = useState<string>("");
  const [inputSkill, setInputSkill] = useState<Skill>({
    name: "",
    level: "beginner",
  });
  const [level, setLevel] = useState<Level[]>([
    "beginner",
    "intermediate",
    "advanced",
  ]);
  const [selectedLevel, setSelectedLevel] = useState<Level | "all">("beginner");

  const [skills, setSkills] = useState<Skill[]>([
    { name: "JavaScript", level: "beginner" },
    { name: "TypeScript", level: "intermediate" },
    { name: "React", level: "advanced" },
  ]);
  const name = "fj";

  const filteredSkills = skills.filter(
    (skill) => skill.level === selectedLevel || selectedLevel === "all",
  );
  const addLevel = (newLevel: Level) => {
    setLevel([...level, newLevel]);
  };

  const addNewSkill = (newSkill: Skill): boolean => {
    if (!newSkill.name.trim() || !newSkill.level) {
      alert("Please provide a valid skill name and level.");
      return false;
    }
    if (
      skills.some(
        (skill) =>
          skill.name.toLocaleLowerCase().trim() ===
          newSkill.name.toLocaleLowerCase().trim(),
      )
    ) {
      alert("Skill already exists.");
      return false;
    }
    alert(`Adding new skill: ${newSkill.name} - ${newSkill.level}`);
    const cleanedSkill: Skill = {
      name: newSkill.name.trim(),
      level: newSkill.level,
    };
    setSkills([...skills, cleanedSkill]);
    return true;
  };
  return {
    name,
    skills,
    filteredSkills,
    addLevel,
    selectedLevel,
    setSelectedLevel,
    inputValue,
    setInputValue,
    level,
    inputSkill,
    setInputSkill,
    addNewSkill,
  };
};
