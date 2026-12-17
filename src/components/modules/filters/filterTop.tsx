import { SearchFilter, View } from "@/components/modules/filters";
import { FilterTopProps } from "@/types";

export default function FilterTop({
  filterHandler,
  className = "",
}: FilterTopProps) {
  return (
    <div className={`flex justify-between ${className}`}>
      <View filterHandler={filterHandler} />

      <SearchFilter
        filterHandler={filterHandler}
        paramName="search"
        defaultValue=""
      />
    </div>
  );
}
