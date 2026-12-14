import { describe, expect, test } from "vitest";
import { isStrongPassword } from "./password";

const checkPass = (password: string, isStrong: boolean) => {
  expect(isStrongPassword(password)).toBe(isStrong);
};

describe("isStrongPassword", () => {
  describe("length", () => {
    test("accepts exactly 8 characters", () => {
      checkPass("asdqwe12", true);
    });
    test("rejects 7 characters", () => {
      checkPass("asdqe12", false);
    });
    test("rejects empty string", () => {
      checkPass("", false);
    });
  });

  describe("digit", () => {
    test("rejects a password with no digit", () => {
      checkPass("asdqeweqw", false);
    });
    test("accepts a password with digit", () => {
      checkPass("asdqeweqw123", true);
    });
  });

  describe("space", () => {
    test("rejects a password with spaces", () => {
      checkPass("asdq 1234", false);
    });
  });
});
