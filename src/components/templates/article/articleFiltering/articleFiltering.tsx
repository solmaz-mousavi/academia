"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ParamName } from "@/types/course/course.type";
import FilterTop from "@/components/modules/filters/filterTop";
import ToggleFilterBtn from "@/components/modules/filters/toggleFilterBtn";
import ArticleFilterItems from "./articleFilterItems";

export default function ArticleFiltering({
  categories,
}: {
  categories: string[];
}) {
  const [showFilter, setShowFilter] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams?.toString());

  function filterHandler<T extends string>(
    paramName: ParamName,
    value: T
  ): void {
    sp.set(paramName, value);
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  function resetFilterHandler(paramName: ParamName) {
    sp.delete(paramName);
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

        <ArticleFilterItems
          filterHandler={filterHandler}
          resetFilterHandler={resetFilterHandler}
          showFilter={showFilter}
          categories={categories}
        />
      </div>
    </div>
  );
}
