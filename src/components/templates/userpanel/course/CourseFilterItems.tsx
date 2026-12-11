import SelectFilter from "@/components/modules/filters/selectFilter";
import { DEFAULT_PERPAGE } from "@/configs/filters";
import { FilterHandler, ResetFilterHandler } from "@/types/filter.type";

export default function CourseFilterItems({
  filterHandler,
  resetFilterHandler,
  showFilter,
  categories,
  className,
}: {
  filterHandler: FilterHandler;
  resetFilterHandler: ResetFilterHandler;
  showFilter: boolean;
  categories: string[];
  className?:string;
}) {
  return (
    <div
      className={`${
        showFilter ? "h-auto opacity-100 py-5 mb-5" : "h-0 opacity-0 py-0 mb-0"
      } px-4 border border-primary rounded-sm transition-all ${className}`}
    >
      <div className="flex flex-wrap gap-3 pb-4">
        <SelectFilter
          filterHandler={filterHandler}
          resetFilterHandler={resetFilterHandler}
          paramName="perPage"
          values={["4", "8", "12"]}
          defaultValue={DEFAULT_PERPAGE.toString()}
          label="per page"
        />
        <SelectFilter
          filterHandler={filterHandler}
          resetFilterHandler={resetFilterHandler}
          paramName="category"
          values={["all", ...categories]}
          defaultValue="all"
          label="category"
        />
      </div>
    </div>
  );
}
