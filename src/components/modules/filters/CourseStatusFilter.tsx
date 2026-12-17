"use client";
import { CourseStatus, CourseStatusFilterProps } from "@/types";
import { useSearchParams } from "next/navigation";

export const statuses: { label: string; value: CourseStatus }[] = [
  { label: "All Courses", value: "all" },
  { label: "Not Started", value: "notstarted" },
  { label: "In Progress", value: "inprogress" },
  { label: "Completed", value: "completed" },
] as const;

export default function CourseStatusFilter({
  filterHandler,
  resetFilterHandler,
  className = "",
}: CourseStatusFilterProps) {
  const paramName = "status";
  const searchParams = useSearchParams();
  const defaultStatus = searchParams.get("status") || "all";

  function statusHandler(value: string) {
    if (value === "all") {
      resetFilterHandler(paramName);
    } else {
      filterHandler(paramName, value);
    }
  }

  return (
    <div className={`flex flex-wrap ${className}`}>
      {statuses.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => statusHandler(item.value)}
          className={`px-6 py-1 text-foreground/60 cursor-pointer ${
            defaultStatus === item.value
              ? "font-bold border! border-gray/40! shadow-sm rounded-md bg-primary/10"
              : ""
          }`}
          onChange={() => filterHandler(paramName, item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
