import { useRef } from "react";
import {
  FilterHandlerType,
  ParamName,
  ResetFilterHandlerType,
} from "../../../types/course.type";
import { CiFilter } from "react-icons/ci";

export default function RangeFilter({
  filterHandler,
  resetFilterHandler,
  paramName,
  label,
  maxRange,
}: {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  paramName: ParamName;
  label: string;
  maxRange: number;
}) {
  const inputref = useRef<HTMLInputElement>(null);
  const defaultValue = maxRange;
  const resetHandler = () => {
    if (inputref.current) {
      inputref.current.value = defaultValue.toString();
    }
  };

  return (
    <div className="flex gap-2 items-center">
      <label htmlFor="perPage" className="text-gray-dark text-sm w-20 text-right">
        {label}:
      </label>
      <input
        type="range"
        ref={inputref}
        name={paramName}
        id={paramName}
        min={0}
        max={maxRange}
        defaultValue={defaultValue}
        onClick={(event) =>
          filterHandler(paramName, event.currentTarget.value.toString())
        }
        className="accent-turquoise w-30"
      />
      <button
        onClick={() => {
          resetFilterHandler(paramName);
          resetHandler();
        }}
      >
        <CiFilter className="cursor-pointer text-2xl text-turquoise font-bold" />
      </button>
    </div>
  );
}
