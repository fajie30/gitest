// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import SkillForm from "./SkillForm";

afterEach(cleanup); // start each test with an empty page

async function submitSkill(accepted: boolean) {
  const user = userEvent.setup();
  const onAdd = vi.fn(() => accepted);
  render(<SkillForm onAdd={onAdd} level={["beginner", "advanced"]} />);
  const input = screen.getByPlaceholderText<HTMLInputElement>("Skill name");

  await user.type(input, "Docker");
  await user.click(screen.getByRole("button", { name: "Add Skill" }));

  return { input, onAdd };
}

async function selectLevel(level: string) {
  const user = userEvent.setup();
  const onAdd = vi.fn(() => true);
  render(<SkillForm onAdd={onAdd} level={["beginner", "advanced"]} />);
  const input = screen.getByPlaceholderText<HTMLInputElement>("Skill name");
  const select = screen.getByRole<HTMLSelectElement>("combobox");

  await user.type(input, "Docker");
  await user.selectOptions(select, level);
  await user.click(screen.getByRole("button", { name: "Add Skill" }));
  return { input, select, onAdd };
}

test("clears the input when the skill is added", async () => {
  const { input, onAdd } = await submitSkill(true);

  expect(onAdd).toHaveBeenCalledWith({ name: "Docker", level: "beginner" });
  expect(input.value).toBe("");
});

test("keeps the text when the skill is rejected", async () => {
  const { input } = await submitSkill(false);

  expect(input.value).toBe("Docker");
});

test("sends the selected level", async () => {
  const { select, onAdd } = await selectLevel("advanced");
  expect(onAdd).toHaveBeenCalledWith({ name: "Docker", level: "advanced" });
  expect(select.value).toBe("beginner");
});
