import { SearchFilter, View } from "@/components/modules/filters";
import { FilterHandler } from "@/types";

export default function FilterTop({
  filterHandler,
}: {
  filterHandler: FilterHandler;
}) {
  return (
    <div className="flex justify-between">
      <View filterHandler={filterHandler} />

      <SearchFilter
        filterHandler={filterHandler}
        paramName="search"
        defaultValue=""
      />
    </div>
  );
}
