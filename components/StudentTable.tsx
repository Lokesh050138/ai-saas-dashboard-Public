"use client";

import { useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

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

export default function StudentTable() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [sortAsc, setSortAsc] = useState(true);
  const pressedOnItem = useRef(false);

  const pageSize = 5;

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) &&
      (status === "All" || s.status === status),
  );

  const sorted = [...filtered].sort((a, b) =>
    sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
  );

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));

  const visible = sorted.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="mt-8 w-full min-w-0 pt-6">
      {/* Search and Filter */}
      <div className="flex flex-wrap items-center gap-2 ">
        <Input
          className="w-full max-w-sm focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-input"
          placeholder="Search student..."
          aria-label="Search student"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <div className="relative">
          <Select
            value={status}
            onValueChange={(value) => {
              setStatus(value);
              setPage(1);
            }}
          >
            <SelectTrigger
              className="w-30 rounded-lg"
              aria-label="Filter by status"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent
              position="popper"
              className="w-30 min-w-30 rounded-lg"
            >
              {["All", "Active", "Inactive"].map((option) => (
                <SelectItem
                  key={option}
                  value={option}
                  onPointerDown={() => {
                    pressedOnItem.current = true;
                  }}
                  onPointerUp={(e) => {
                    if (!pressedOnItem.current) e.preventDefault();
                    pressedOnItem.current = false;
                  }}
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Student Table */}
      <div className="mt-4 w-full overflow-x-auto">
        <Table className="w-full table-fixed">
          <colgroup>
            <col className="w-[32%]" />
            <col className="w-[43%]" />
            <col className="w-[25%]" />
          </colgroup>

          <TableHeader>
            <TableRow>
              <TableHead className="text-left">
                <button
                  type="button"
                  className="flex items-center gap-2 font-medium hover:text-primary"
                  onClick={() => {
                    setSortAsc((prev) => !prev);
                    setPage(1);
                  }}
                  aria-label={`Sort by name, currently ${
                    sortAsc ? "ascending" : "descending"
                  }`}
                  title={`Click to sort ${
                    sortAsc ? "descending" : "ascending"
                  }`}
                >
                  <span>Name</span>
                  <Badge
                    variant="secondary"
                    className="text-[10px] font-medium"
                  >
                    {sortAsc ? "A–Z ↑" : "Z–A ↓"}
                  </Badge>
                </button>
              </TableHead>

              <TableHead className="text-left">Course</TableHead>

              <TableHead className="text-left">Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {visible.map((s) => (
              <TableRow key={s.name}>
                <TableCell className="text-left break-words">
                  {s.name}
                </TableCell>

                <TableCell className="text-left break-words">
                  {s.course}
                </TableCell>

                <TableCell className="text-left">
                  <Badge>{s.status}</Badge>
                </TableCell>
              </TableRow>
            ))}

            {sorted.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} className="text-center">
                  No students found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          className="rounded-md border px-3 py-1 text-sm disabled:opacity-50"
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <span className="text-sm">
          Page {page} of {totalPages}
        </span>

        <button
          className="rounded-md border px-3 py-1 text-sm disabled:opacity-50"
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
