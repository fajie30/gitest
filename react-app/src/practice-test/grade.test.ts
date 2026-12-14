import { expect, test } from "vitest";
import { grade } from "./grade";

const expectGrade = (score: number, letter: string) => {
  expect(grade(score)).toBe(letter);
};

test("90-100 should display A", () => {
  expectGrade(100, "A");
  expectGrade(90, "A");
});

test("80 to 89: B", () => {
  expectGrade(80, "B");
  expectGrade(89, "B");
});

test("50 to 79: C", () => {
  expectGrade(50, "C");
  expectGrade(79, "C");
});

test("under 50: F", () => {
  expectGrade(0, "F");
  expectGrade(49, "F");
});

test("above 100 or below 0: invalid", () => {
  expectGrade(-10, "invalid");
  expectGrade(115, "invalid");
});
