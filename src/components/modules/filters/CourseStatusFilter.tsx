"use client";
import { FilterHandlerType, ResetFilterHandlerType } from "@/types";
import {  useSearchParams } from "next/navigation";

const statuses = [
  { label: "All Courses", value: "all" },
  { label: "In Progress", value: "inprogress" },
  { label: "Completed", value: "completed" },
] as const;

export default function CourseStatusFilter({
  filterHandler,
  resetFilterHandler,
  className,
}: {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  className?: string;
}) {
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
          className={`px-6 py-4 navbar-link ${
            defaultStatus === item.value
              ? "active-navbar-link"
              : ""
          }`}
          onChange={() => filterHandler(paramName, item)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
