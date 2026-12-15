import "./App.css";
import type { SkillType } from "./types/skill";
import SkillComponent from "./components/Skill";
import { useSkill } from "./hook/useSkill";
import SkillForm from "./components/SkillForm";
import UserList from "./components/UserList";

function App() {
  const skillattributes = useSkill();

  const onAddSkill = (skill: SkillType): boolean => {
    return skillattributes.addNewSkill(skill);
  };

  return (
    <>
      <main>
        <h1>Vite + React</h1>
        <p>Hello, {skillattributes.name}!</p>

        <div>
          {skillattributes.level.length > 0 && (
            <button onClick={() => skillattributes.setSelectedLevel("all")}>
              {skillattributes.selectedLevel === "all" ? "✅" : ""} All
            </button>
          )}
          {skillattributes.level.map((lvl) => (
            <button
              key={lvl}
              onClick={() => skillattributes.setSelectedLevel(lvl)}
            >
              {lvl === skillattributes.selectedLevel ? "✅" : ""} {lvl}
            </button>
          ))}
        </div>

        <br />
        <br />
        <SkillForm onAdd={onAddSkill} level={skillattributes.level} />

        <ul>
          {skillattributes.filteredSkills.length > 0 ? (
            skillattributes.filteredSkills.map((skill) => (
              <li key={skill.name}>
                <SkillComponent
                  skill={skill}
                  onDelete={skillattributes.deleteSkill}
                />
              </li>
            ))
          ) : (
            <li>No skills found for the selected level.</li>
          )}
        </ul>

        <UserList />
      </main>
      <footer>Made by fj</footer>
    </>
  );
}

export default App;
