
"use client";

import { useEffect, useState } from "react";
import StudentTable, { type Student } from "@/components/StudentTable";
import CourseChart, { type Course } from "@/components/CourseChart";
import { Button } from "@/components/ui/button";

type Data = {
  students: Student[];
  courses: Course[];
};

export default function DashboardData() {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    fetch("/api/dashboard")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Request failed");
        }

        return res.json();
      })
      .then((result: Data) => {
        if (!ignore) {
          setData(result);
          setError(false);
        }
      })
      .catch(() => {
        if (!ignore) {
          setError(true);
        }
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  // Error State
  if (error) {
    return (
      <div className="panel p-6" role="alert">
        <p className="mb-4">
          Could not load dashboard data.
        </p>

        <Button
          onClick={() => {
            setError(false);
            setData(null);
            setAttempt((n) => n + 1);
          }}
        >
          Retry
        </Button>
      </div>
    );
  }

  // Loading State
  if (!data) {
    return (
      <p className="panel p-6" role="status">
        Loading dashboard...
      </p>
    );
  }

  // Success State
  return (
    <>
      <section className="panel p-6">
        <StudentTable students={data.students} />
      </section>

      <section className="panel p-6">
        <CourseChart courses={data.courses} />
      </section>
    </>
  );
}
