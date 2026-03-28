import TodoList from "./TodoList";
import { test, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

test("user can add and clear todo", () => {
  render(<TodoList />);

  const desc = screen.getByPlaceholderText("Description");
  fireEvent.change(desc, { target: { value: "Go to coffee" } });

  const date = screen.getByPlaceholderText("Date");
  fireEvent.change(date, { target: { value: "2025-11-20" } });

  const addButton = screen.getByText("Add");
  fireEvent.click(addButton);

  //check todo exists
  expect(screen.getByRole("table")).toHaveTextContent(/go to coffee/i);

  const clearButton = screen.getByText("Clear");
  fireEvent.click(clearButton);

  //todo removed?
  expect(screen.getByRole("table")).not.toHaveTextContent(/go to coffee/i);
});

afterEach(() => {
  cleanup();
});
