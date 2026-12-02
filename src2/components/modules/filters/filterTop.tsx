import SearchFilter from "@/components/modules/filters/searchFilter";
import View from "@/components/modules/filters/view";
import { FilterHandler, ResetFilterHandler } from "@/types/filter.type";

export default function FilterTop({
  filterHandler,
  resetFilterHandler,
}: {
  filterHandler: FilterHandler;
  resetFilterHandler: ResetFilterHandler;
}) {
  return (
    <div className="flex justify-between">
      <View filterHandler={filterHandler} />

      <SearchFilter
        filterHandler={filterHandler}
        resetFilterHandler={resetFilterHandler}
        paramName="search"
        defaultValue=""
      />
    </div>
  );
}
