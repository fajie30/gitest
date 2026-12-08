import type { Skill, Level } from "../types/skill";
import { useEffect, useState } from "react";

export const useSkill = () => {
  const [selectedLevel, setSelectedLevel] = useState<Level | "all">("all");
  const level: Level[] = ["beginner", "intermediate", "advanced"];
  const DEFAULT_SKILLS: Skill[] = [
    { name: "JavaScript", level: "beginner" },
    { name: "TypeScript", level: "intermediate" },
    { name: "React", level: "advanced" },
  ];
  const [skills, setSkills] = useState<Skill[]>(() => {
    try {
      const saved = localStorage.getItem("skills");
      return saved ? JSON.parse(saved) : DEFAULT_SKILLS;
    } catch {
      return DEFAULT_SKILLS;
    }
  });

  const name = "fj";

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

  const filteredSkills = skills.filter(
    (skill) => skill.level === selectedLevel || selectedLevel === "all",
  );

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
    selectedLevel,
    setSelectedLevel,
    level,
    addNewSkill,
  };
};
