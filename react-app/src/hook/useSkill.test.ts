// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { useSkill } from "./useSkill";

beforeEach(() => {
  vi.stubGlobal("alert", vi.fn()); // fake alert: there's no real popup in tests
});

afterEach(() => {
  cleanup();
  localStorage.clear(); // so one test's skills don't leak into the next
  vi.unstubAllGlobals();
});

test("rejects a duplicate, ignoring case and spaces", () => {
  const { result } = renderHook(() => useSkill());

  let added = true;
  act(() => {
    added = result.current.addNewSkill({ name: " react ", level: "beginner" });
  });

  expect(added).toBe(false);
  expect(result.current.skills).toHaveLength(3);
});

test("deletes a skill from the list and localStorage", () => {
  const { result } = renderHook(() => useSkill());

  act(() => {
    result.current.deleteSkill("React");
  });

  const names = ["JavaScript", "TypeScript"];
  expect(result.current.skills.map((skill) => skill.name)).toEqual(names);

  const saved: { name: string }[] = JSON.parse(
    localStorage.getItem("skills") ?? "[]",
  );
  expect(saved.map((skill) => skill.name)).toEqual(names);
});

test("rejects a name over 100 characters", () => {
  const { result } = renderHook(() => useSkill());

  let added = true;
  act(() => {
    added = result.current.addNewSkill({
      name: "a".repeat(101),
      level: "beginner",
    });
  });

  expect(added).toBe(false);
  expect(result.current.skills).toHaveLength(99);
});
