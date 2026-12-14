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

test;
