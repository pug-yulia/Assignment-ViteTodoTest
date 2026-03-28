import TodoTable from "./TodoTable";
import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import type { Todo } from "./types";

test("renders todo in table", () => {
  const todos: Todo[] = [
    { description: "Go to coffee", date: "2025-11-20", priority: "low" },
  ];

  render(<TodoTable todos={todos} />);

  const table = screen.getByRole("table");
  expect(table).toHaveTextContent(/go to coffee/i);
});
