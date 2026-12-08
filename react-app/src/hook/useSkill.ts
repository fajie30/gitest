import type { Skill, Level } from "../types/skill";
import { useEffect, useState } from "react";

export const useSkill = () => {
  const [inputValue, setInputValue] = useState<string>("");

  const [level, setLevel] = useState<Level[]>([
    "beginner",
    "intermediate",
    "advanced",
  ]);
  const [selectedLevel, setSelectedLevel] = useState<Level | "all">("all");

  //   const [skills, setSkills] = useState<Skill[]>([
  //     { name: "JavaScript", level: "beginner" },
  //     { name: "TypeScript", level: "intermediate" },
  //     { name: "React", level: "advanced" },
  //   ]);
  const [skills, setSkills] = useState<Skill[]>(() => {
    const savedSkills = localStorage.getItem("skills");
    return savedSkills
      ? JSON.parse(savedSkills)
      : [
          { name: "JavaScript", level: "beginner" },
          { name: "TypeScript", level: "intermediate" },
          { name: "React", level: "advanced" },
        ];
  });

  const name = "fj";

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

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
    addNewSkill,
  };
};
