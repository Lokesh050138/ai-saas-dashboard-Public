// FILE: tests/StudentTable.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import StudentTable from "@/components/StudentTable";

describe("StudentTable", () => {
  it("shows the first 5 students and the page number", () => {
    render(<StudentTable />);
    expect(screen.getByText("Amit Singh")).toBeInTheDocument();
    expect(screen.queryByText("Vikram Rao")).not.toBeInTheDocument();
    expect(screen.getByText("Page 1 of 2")).toBeInTheDocument();
  });

  it("filters students by search text", async () => {
    const user = userEvent.setup();
    render(<StudentTable />);
    await user.type(screen.getByPlaceholderText("Search student..."), "pri");
    expect(screen.getByText("Priya Verma")).toBeInTheDocument();
    expect(screen.queryByText("Amit Singh")).not.toBeInTheDocument();
  });

  it("shows a message when nobody matches", async () => {
    const user = userEvent.setup();
    render(<StudentTable />);
    await user.type(screen.getByPlaceholderText("Search student..."), "xyz");
    expect(screen.getByText("No students found")).toBeInTheDocument();
  });
});