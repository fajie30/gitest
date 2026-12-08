//declare Level and Skill types here
type Level = "beginner" | "intermediate" | "advanced";
type Skill = {
  name: string;
  level: Level;
};
//declare an array of skills
const skills: Skill[] = [
  { name: "JavaScript", level: "beginner" },
  { name: "TypeScript", level: "intermediate" },
  { name: "React", level: "advanced" },
];
const getSkillsByLevel = (list: Skill[], level: Level): Skill[] => {
  return list.filter((skill) => skill.level === level);
};
console.log(getSkillsByLevel(skills, "beginner")); // Output: [{ name: "JavaScript", level: "beginner" }]
