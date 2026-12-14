// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import ShoppingList from "./ShoppingList";

afterEach(cleanup);

const addItem = async (
  user: ReturnType<typeof userEvent.setup>,
  item: string,
) => {
  if (item) await user.type(screen.getByPlaceholderText("add item"), item);
  await user.click(screen.getByRole("button", { name: "Add Item" }));
};

test("starts with no items", () => {
  render(<ShoppingList />);
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
});

test("adds an item and empties the input", async () => {
  const user = userEvent.setup();
  render(<ShoppingList />);

  await addItem(user, "Soy");

  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  expect(screen.getByText("Soy")).toBeTruthy();
  expect(screen.getByPlaceholderText<HTMLInputElement>("add item").value).toBe(
    "",
  );
});

test("ignores an empty input", async () => {
  const user = userEvent.setup();
  render(<ShoppingList />);

  await addItem(user, "");

  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
});

test("deletes only the clicked item", async () => {
  const user = userEvent.setup();
  render(<ShoppingList />);
  await addItem(user, "Soy");
  await addItem(user, "Milk");

  const buttons = screen.getAllByRole("button", { name: "🗑️" });
  await user.click(buttons[0]); // Soy's button

  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  expect(screen.getByText("Milk")).toBeTruthy();
  expect(screen.queryByText("Soy")).toBeNull();
});
