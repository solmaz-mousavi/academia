import CheckboxFilter from "@/components/modules/filters/checkboxFilter";
import RangeFilter from "@/components/modules/filters/rangeFilter";
import SelectFilter from "@/components/modules/filters/selectFilter";
import { DEFAULT_PERPAGE } from "@/configs/filters";
import { FilterHandler, ResetFilterHandler } from "@/types/filter.type";

export default function CourseFilterItems({
  filterHandler,
  resetFilterHandler,
  showFilter,
  categories,
  maxPrice,
}: {
  filterHandler: FilterHandler;
  resetFilterHandler: ResetFilterHandler;
  showFilter: boolean;
  categories: string[];
  maxPrice: number;
}) {
  return (
    <div
      className={`${
        showFilter ? "h-auto opacity-100 py-5 mb-5" : "h-0 opacity-0 py-0 mb-0"
      } px-2 border border-turquoise rounded-sm transition-all`}
    >
      <div className="flex flex-wrap gap-3 pb-4 border-b border-b-gray/30">
        <SelectFilter
          filterHandler={filterHandler}
          resetFilterHandler={resetFilterHandler}
          paramName="perPage"
          values={["3", "6", "9", "12"]}
          defaultValue={DEFAULT_PERPAGE.toString()}
          label="per page"
        />
        <SelectFilter
          filterHandler={filterHandler}
          resetFilterHandler={resetFilterHandler}
          paramName="sortBy"
          values={[
            "recent",
            "best score",
            "max discount",
            "max price",
            "min price",
          ]}
          defaultValue="recent"
          label="sort by"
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
      <div className="flex flex-wrap gap-x-10 gap-y-2 pt-3">
        <RangeFilter
          filterHandler={filterHandler}
          resetFilterHandler={resetFilterHandler}
          paramName="maxPrice"
          maxRange={maxPrice}
          label="max price"
        />
        <CheckboxFilter
          filterHandler={filterHandler}
          paramName="hasDiscount"
          label="only items on sale"
        />
      </div>
    </div>
  );
}
