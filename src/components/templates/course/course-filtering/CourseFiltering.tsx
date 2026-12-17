"use client";
import { ParamName } from "@/types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { FilterTop, ToggleFilterBtn } from "@/components/modules/filters";
import CourseFilterItems from "./CourseFilterItems";
import { CourseFilteringProps } from "@/types/course/courseProps.type";

export default function CourseFiltering({
  categories,
  maxPrice,
}: CourseFilteringProps) {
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
    <div className="bg-background py-10 px-4">
      <div className="container">
        <FilterTop
          filterHandler={filterHandler}
        />

        <ToggleFilterBtn
          showFilter={showFilter}
          setShowFilter={setShowFilter}
        />

        <CourseFilterItems
          filterHandler={filterHandler}
          resetFilterHandler={resetFilterHandler}
          showFilter={showFilter}
          categories={categories}
          maxPrice={maxPrice}
        />
      </div>
    </div>
  );
}
