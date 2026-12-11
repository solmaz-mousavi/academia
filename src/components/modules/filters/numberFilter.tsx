import {
  FilterHandlerType,
  ParamName,
  ResetFilterHandlerType,
} from "@/types/course/course.type";
import { useRef } from "react";
import { CiFilter } from "react-icons/ci";

export default function NumberFilter({
  filterHandler,
  resetFilterHandler,
  paramName,
  defaultValue,
  label,
}: {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  paramName: ParamName;
  defaultValue: number;
  label: string;
}) {
  const inputref = useRef<HTMLInputElement>(null);
  const resetHandler = () => {
    if (inputref.current) {
      inputref.current.value = defaultValue.toString();
    }
  };

  return (
    <div className="flex gap-2 items-center">
      <label htmlFor="perPage" className="text-gray-dark">
        {label}:
      </label>
      <input
        ref={inputref}
        name={paramName}
        id={paramName}
        defaultValue={defaultValue}
        onChange={(event) => filterHandler(paramName, event.target.value)}
        className="w-30 h-7 text-gray-dark border rounded-sm border-gray outline-0"
      />
      <button
        onClick={() => {
          resetFilterHandler(paramName);
          resetHandler();
        }}
      >
        <CiFilter className="cursor-pointer text-3xl text-turquoise font-bold" />
      </button>
    </div>
  );
}
