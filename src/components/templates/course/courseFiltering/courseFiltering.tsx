"use client";
import { ParamName } from "../../../../types/course/course.type";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import FilterTop from "../../../modules/filters/filterTop";
import ToggleFilterBtn from "../../../modules/filters/toggleFilterBtn";
import CourseFilterItems from "./courseFilterItems";

export default function CourseFiltering({
  categories,
  maxPrice,
}: {
  categories: string[];
  maxPrice: number;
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
    <div className="bg-background py-10 px-4">
      <div className="container">
        <FilterTop
          filterHandler={filterHandler}
          resetFilterHandler={resetFilterHandler}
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
