import { SkillSchema, type SkillType, type LevelType } from "../types/skill";
import { useEffect, useState } from "react";

export const useSkill = () => {
  const [selectedLevel, setSelectedLevel] = useState<LevelType | "all">("all");
  const level: LevelType[] = ["beginner", "intermediate", "advanced"];
  const DEFAULT_SKILLS: SkillType[] = [
    { name: "JavaScript", level: "beginner" },
    { name: "TypeScript", level: "intermediate" },
    { name: "React", level: "advanced" },
  ];
  const [skills, setSkills] = useState<SkillType[]>(() => {
    try {
      const saved = localStorage.getItem("skills");
      if (!saved) return DEFAULT_SKILLS;
      const data: unknown = JSON.parse(saved);
      const result = SkillSchema.array().safeParse(data);
      return result.success ? result.data : DEFAULT_SKILLS;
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

  const addNewSkill = (newSkill: SkillType): boolean => {
    const trimmedNewSkill = newSkill.name.trim();
    if (!trimmedNewSkill || !newSkill.level) {
      alert("Please provide a valid skill name and level.");
      return false;
    }
    if (trimmedNewSkill.length > 100) {
      alert("Skill name must be 100 characters or less.");
      return false;
    }
    if (
      skills.some(
        (skill) =>
          skill.name.toLocaleLowerCase().trim() ===
          trimmedNewSkill.toLocaleLowerCase(),
      )
    ) {
      alert("Skill already exists.");
      return false;
    }
    alert(`Adding new skill: ${newSkill.name} - ${newSkill.level}`);
    const cleanedSkill: SkillType = {
      name: trimmedNewSkill,
      level: newSkill.level,
    };
    setSkills([...skills, cleanedSkill]);
    return true;
  };
  const deleteSkill = (skillName: string) => {
    setSkills(skills.filter((skill) => skill.name !== skillName));
  };

  return {
    name,
    skills,
    filteredSkills,
    selectedLevel,
    setSelectedLevel,
    level,
    addNewSkill,
    deleteSkill,
  };
};
