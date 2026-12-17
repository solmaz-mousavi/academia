import { SearchFilterProps } from "@/types";
import { CiSearch } from "react-icons/ci";

export default function SearchFilter({
  filterHandler,
  paramName,
  defaultValue,
    className = "",
}: SearchFilterProps) {
  return (
    <div className={`flex justify-between gap-2 items-center border border-gray/50 has-focus:border-primary rounded-md px-2 ${className}`}>
      <input
        name={paramName}
        id={paramName}
        defaultValue={defaultValue}
        onChange={(event) => filterHandler(paramName, event.target.value)}
        className="input md:w-40 border-0 bg-transparent"
      />
      <CiSearch className="cursor-pointer text-3xl text-foreground/60 font-bold" />
    </div>
  );
}
