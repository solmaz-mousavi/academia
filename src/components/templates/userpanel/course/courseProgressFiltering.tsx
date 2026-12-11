"use client";
import { ParamName } from "@/types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  ToggleFilterBtn,
  CourseStatusFilter,
} from "@/components/modules/filters";
import CourseFilterItems from "./CourseFilterItems";

export default function CourseProgressFiltering({
  categories,
}: {
  categories: string[];
}) {
  const [showFilter, setShowFilter] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams?.toString());

  function filterHandler<T extends string>(paramName: ParamName, value: T) {
    sp.set(paramName, value);
    if (paramName !== "page") {
      sp.set("page", "1");
    }
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  function resetFilterHandler(paramName: ParamName) {
    sp.delete(paramName);
    if (paramName !== "page") {
      sp.set("page", "1");
    }
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  return (
    <div className="py-4 px-2">
      <CourseStatusFilter
        filterHandler={filterHandler}
        resetFilterHandler={resetFilterHandler}
      />

      <ToggleFilterBtn
        showFilter={showFilter}
        setShowFilter={setShowFilter}
        className="text-white"
      />

      <CourseFilterItems
        filterHandler={filterHandler}
        resetFilterHandler={resetFilterHandler}
        showFilter={showFilter}
        categories={categories}
        className="border-white/50 bg-background"
      />
    </div>
  );
}
