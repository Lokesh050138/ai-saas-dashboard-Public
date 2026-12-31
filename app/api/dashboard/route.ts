import { NextResponse, type NextRequest } from "next/server";
import { createHmac } from "crypto";

const students = [
  { id: 1, name: "Rahul Sharma", course: "Web Development", status: "Active" },
  { id: 2, name: "Priya Verma", course: "Data Science", status: "Active" },
  { id: 3, name: "Amit Singh", course: "UI Design", status: "Inactive" },
  { id: 4, name: "Neha Gupta", course: "AI Basics", status: "Active" },
  { id: 5, name: "Karan Mehta", course: "Web Development", status: "Inactive" },
  { id: 6, name: "Sneha Patil", course: "Data Science", status: "Active" },
  { id: 7, name: "Vikram Rao", course: "UI Design", status: "Active" },
  { id: 8, name: "Anjali Nair", course: "AI Basics", status: "Inactive" },
];

const courses = [
  { course: "Web Dev", students: 420 },
  { course: "Data Science", students: 310 },
  { course: "UI Design", students: 280 },
  { course: "AI Basics", students: 238 },
];

function isLoggedIn(session?: string) {
  const secret = process.env.AUTH_SECRET;
  if (!session || !secret) return false;
  const i = session.lastIndexOf(".");
  if (i < 0) return false;
  const expected = createHmac("sha256", secret)
    .update(session.slice(0, i))
    .digest("hex");
  return session.slice(i + 1) === expected;
}

export async function GET(req: NextRequest) {
  if (!isLoggedIn(req.cookies.get("session")?.value)) {
    return NextResponse.json({ error: "Please log in." }, { status: 401 });
  }
  return NextResponse.json({ students, courses });
}