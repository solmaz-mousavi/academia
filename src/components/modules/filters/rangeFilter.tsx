import { useRef, useState } from "react";
import {
  FilterHandlerType,
  ParamName,
  ResetFilterHandlerType,
} from "../../../types/course/course.type";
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
  const [value, setValue] = useState(defaultValue);
  const resetHandler = () => {
    if (inputref.current) {
      inputref.current.value = defaultValue.toString();
      setValue(defaultValue);
    }
  };

  return (
    <div className="flex gap-2 items-center">
      <label htmlFor="perPage" className="text-foreground/70 text-sm w-20 text-right">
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
          {
            filterHandler(paramName, event.currentTarget.value.toString());
            setValue(Number(event.currentTarget.value));
          }
        }
        className="accent-primary w-30"
      />
      <span className="description">{value}</span>
      <button
        onClick={() => {
          resetFilterHandler(paramName);
          resetHandler();
        }}
      >
        <CiFilter className="cursor-pointer text-2xl text-primary font-bold" />
      </button>
    </div>
  );
}
