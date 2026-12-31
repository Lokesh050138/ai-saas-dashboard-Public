import type { Metadata } from "next";

import StatsCards from "@/components/StatsCards";
import ChatBox from "@/components/ChatBox";
import LogoutButton from "@/components/LogoutButton";
import PageHeader from "@/components/PageHeader";
import DashboardData from "@/components/DashboardData";

export const metadata: Metadata = {
  title: "AI Student Portal Dashboard",
  description:
    "Manage students, courses, analytics and AI-powered study assistance from your dashboard.",
};

export default function Home() {
  return (
    <main className="w-full min-w-0 p-4 sm:p-8 lg:px-14">
      <PageHeader
        label="Student portal"
        title="AI Student Portal Dashboard"
        description="Review students, courses and attendance."
        action={<LogoutButton />}
      />

      <div className="w-full min-w-0 space-y-6">
        <StatsCards />

        
          <DashboardData />
        

      </div>

      <ChatBox />
    </main>
  );
}