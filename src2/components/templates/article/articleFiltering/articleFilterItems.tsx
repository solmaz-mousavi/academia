import SelectFilter from "@/components/modules/filters/selectFilter";
import { DEFAULT_PERPAGE } from "@/configs/filters";
import { FilterHandler, ResetFilterHandler } from "@/types/filter.type";

export default function ArticleFilterItems({
  filterHandler,
  resetFilterHandler,
  showFilter,
  categories,
}: {
  filterHandler: FilterHandler;
  resetFilterHandler: ResetFilterHandler;
  showFilter: boolean;
  categories: string[];
}) {
  return (
    <div
      className={`${
        showFilter ? "h-auto opacity-100 py-5 mb-5" : "h-0 opacity-0 py-0 mb-0"
      } px-2 border border-turquoise rounded-sm transition-all`}
    >
      <div className="flex flex-wrap gap-3 pb-4">
        <SelectFilter
          filterHandler={filterHandler}
          resetFilterHandler={resetFilterHandler}
          paramName="perPage"
          values={["3", "6", "9", "12"]}
          defaultValue={DEFAULT_PERPAGE.toString()}
          label="items per page"
        />
        <SelectFilter
          filterHandler={filterHandler}
          resetFilterHandler={resetFilterHandler}
          paramName="sortBy"
          values={["recent", "best score"]}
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
    </div>
  );
}
