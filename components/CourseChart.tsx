"use client";

import { Bar, BarChart, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export type Course = { course: string; students: number };

const chartConfig = {
  students: { label: "Students", color: "#3f51c1" },
};

export default function CourseChart({ courses }: { courses: Course[] }) {
  return (
    <div className="w-full min-w-0">
      <h2 className="mb-4 text-lg font-bold">Students by course</h2>

      <ChartContainer
        config={chartConfig}
        className="h-[260px] w-full min-w-0 sm:h-[300px]"
      >
        <BarChart
          data={courses}
          accessibilityLayer
          margin={{ top: 16, right: 10, left: 0, bottom: 10 }}
        >
          <XAxis
            dataKey="course"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            interval={0}
            tick={{ fontSize: 11 }}
          />
          <YAxis
            width={35}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11 }}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="students" fill="var(--color-students)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}