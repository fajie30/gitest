import { useLLM } from "../hook/useLLM";
import { useRef, useState } from "react";
import { parseSkills } from "../utils/parseSkills";
import type { SkillType } from "../types/skill";

type Props = {
  existing: SkillType[];
  onAddMany: (skills: SkillType[]) => void;
};

const INSTRUCTIONS =
  "I will give you a goal. Return ONLY a JSON array of suggested skills, no extra text, " +
  'in this format: [{"name": "...", "level": "beginner"}]. ' +
  "level must be exactly one of: beginner, intermediate, advanced. The goal is: ";

const norm = (name: string) => name.trim().toLowerCase();

export default function SkillSuggest({ existing, onAddMany }: Props) {
  const goalRef = useRef<HTMLInputElement>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const { answer, loading, error, ask } = useLLM();

  const getSuggestedSkills = async () => {
    const goal = goalRef.current?.value.trim();
    if (!goal) {
      alert("Please enter a goal");
      return;
    }
    setSelected(new Set());
    await ask(INSTRUCTIONS + goal, { json: true });
  };

  // Derived, not stored: parsed from `answer`, minus skills you already have.
  const parsed = answer ? parseSkills(answer) : [];
  const owned = new Set(existing.map((s) => norm(s.name)));
  const suggestions = parsed?.filter((s) => !owned.has(norm(s.name)));

  const toggle = (name: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  const addSelected = () => {
    const chosen = (suggestions ?? []).filter((s) => selected.has(s.name));
    onAddMany(chosen);
    setSelected(new Set()); // added ones drop out of the list on their own
  };

  const selectedCount = (suggestions ?? []).filter((s) =>
    selected.has(s.name),
  ).length;

  return (
    <>
      <input type="text" ref={goalRef} maxLength={200} />
      <button onClick={getSuggestedSkills} disabled={loading}>
        Check Skills
      </button>
      <br />
      Suggestions
      {loading && <p>please wait...</p>}
      {error && <p role="alert">{error}</p>}
      {parsed === null && <p>Couldn't read the suggestions, try again.</p>}
      {suggestions && suggestions.length > 0 && (
        <>
          <br />
          <button onClick={addSelected} disabled={selectedCount === 0}>
            Add selected ({selectedCount})
          </button>
          <ul>
            {suggestions.map((s) => (
              <li key={s.name}>
                <label>
                  <input
                    type="checkbox"
                    checked={selected.has(s.name)}
                    onChange={() => toggle(s.name)}
                  />{" "}
                  {s.name} ({s.level})
                </label>
              </li>
            ))}
          </ul>
        </>
      )}
      {parsed && parsed.length > 0 && suggestions?.length === 0 && (
        <p>You already have all of these skills.</p>
      )}
    </>
  );
}
