import {
  FilterHandlerType,
  ParamName,
  ResetFilterHandlerType,
} from "@/types/course.type";
import { CiSearch } from "react-icons/ci";

export default function SearchFilter({
  filterHandler,
  paramName,
  defaultValue,
}: {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  paramName: ParamName;
  defaultValue: string;
}) {

  return (
    <div className="flex justify-between gap-2 items-center border border-foreground/30 rounded-sm px-2">
      <input
        name={paramName}
        id={paramName}
        defaultValue={defaultValue}
        onChange={(event) => filterHandler(paramName, event.target.value)}
        className="w-35 md:w-40 h-7 text-gray-dark border-0 outline-0"
      />
      <CiSearch  className="cursor-pointer text-3xl text-foreground/70 font-bold" />
    </div>
  );
}
