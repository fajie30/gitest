// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import Greeting from "./Greeting";

afterEach(cleanup);

const greetWith = async (name: string = "") => {
  const user = userEvent.setup();
  render(<Greeting />);
  if (name) await user.type(screen.getByPlaceholderText("Your name"), name);
  return user;
};

test("greets the typed name", async () => {
  const user = await greetWith("Ana");
  await user.click(screen.getByRole("button", { name: "Greet" }));
  expect(screen.getByText("Hello, Ana!")).toBeTruthy();
});

test("displays enter name instead when name empty", async () => {
  const user = await greetWith("");

  await user.click(screen.getByRole("button", { name: "Greet" }));
  expect(screen.getByText("Please type a name")).toBeTruthy();
});

test("clears the greeting and the name input", async () => {
  const user = await greetWith("");
  await user.click(screen.getByRole("button", { name: "Clear" }));
  expect(screen.queryByText("Hello, Ana!")).toBeNull();
  expect(screen.getByPlaceholderText<HTMLInputElement>("Your name").value).toBe(
    "",
  );
});
