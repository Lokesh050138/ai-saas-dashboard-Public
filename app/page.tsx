// FILE: app/page.tsx

import type { Metadata } from "next";

import StatsCards from "@/components/StatsCards";
import CourseChart from "@/components/CourseChart";
import StudentTable from "@/components/StudentTable";
import ChatBox from "@/components/ChatBox";
import LogoutButton from "@/components/LogoutButton";

export const metadata: Metadata = {
  title: "AI Student Portal Dashboard",
  description:
    "Manage students, courses, analytics and AI-powered study assistance from your dashboard.",
};

export default function Home() {
  return (
    <main className="w-full min-w-0 p-4 sm:p-6 md:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-xl font-bold sm:text-2xl">
          AI Student Portal Dashboard
        </h1>

        <div className="self-start sm:self-auto">
          <LogoutButton />
        </div>
      </div>

      <div className="w-full min-w-0 space-y-6">
        <StatsCards />

        <CourseChart />

        <StudentTable />

        <ChatBox />
      </div>
    </main>
  );
}
