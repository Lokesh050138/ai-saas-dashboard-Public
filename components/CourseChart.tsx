// FILE 2: src/components/CourseChart.tsx
"use client";

import { Bar, BarChart, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const courseData = [
  { course: "Web Dev", students: 420 },
  { course: "Data Science", students: 310 },
  { course: "UI Design", students: 280 },
  { course: "AI Basics", students: 238 },
];

const chartConfig = {
  students: { label: "Students", color: "#2563eb" },
};

export default function CourseChart() {
  return (
    <ChartContainer config={chartConfig} className="mt-8 h-64 max-w-xl">
      <BarChart data={courseData}>
        <XAxis dataKey="course" />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="students" fill="var(--color-students)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}