import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import StudentTable from "@/components/StudentTable";

// Test ke liye sample data
const students = [
  { name: "Rahul Sharma", course: "Web Development", status: "Active" },
  { name: "Priya Verma", course: "Data Science", status: "Active" },
  { name: "Amit Singh", course: "UI Design", status: "Inactive" },
  { name: "Neha Gupta", course: "AI Basics", status: "Active" },
  { name: "Karan Mehta", course: "Web Development", status: "Inactive" },
  { name: "Sneha Patil", course: "Data Science", status: "Active" },
  { name: "Vikram Rao", course: "UI Design", status: "Active" },
  { name: "Anjali Nair", course: "AI Basics", status: "Inactive" },
];

describe("StudentTable", () => {
  it("shows the first 5 students and the page number", () => {
    render(<StudentTable students={students} />);
    expect(screen.getByText("Amit Singh")).toBeInTheDocument();
    expect(screen.queryByText("Vikram Rao")).not.toBeInTheDocument();
    expect(screen.getByText("Page 1 of 2")).toBeInTheDocument();
  });

  it("filters students by search text", async () => {
    const user = userEvent.setup();
    render(<StudentTable students={students} />);
    await user.type(screen.getByPlaceholderText("Search student..."), "pri");
    expect(screen.getByText("Priya Verma")).toBeInTheDocument();
    expect(screen.queryByText("Amit Singh")).not.toBeInTheDocument();
  });

  it("shows a message when nobody matches", async () => {
    const user = userEvent.setup();
    render(<StudentTable students={students} />);
    await user.type(screen.getByPlaceholderText("Search student..."), "xyz");
    expect(screen.getByText("No students found")).toBeInTheDocument();
  });
});