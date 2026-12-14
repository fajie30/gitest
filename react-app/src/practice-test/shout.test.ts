import { expect, test } from "vitest";
import { shout } from "./shout";

test("makes the text uppercase and adds !", () => {
  expect(shout("hi")).toBe("HI!");
});

test("does not add a second ! when one is there", () => {
  expect(shout("hi!")).toBe("HI!");
});

test("returns only ! for an empty string", () => {
  expect(shout("")).toBe("!");
});
