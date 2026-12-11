import {
  FilterHandlerType,
  ParamName,
  ResetFilterHandlerType,
} from "@/types/course/course.type";
import { useRef } from "react";
import { CiFilter } from "react-icons/ci";

export default function SelectFilter({
  filterHandler,
  resetFilterHandler,
  paramName,
  values,
  defaultValue,
  label,
  className,
}: {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  paramName: ParamName;
  values: string[];
  defaultValue: string;
  label: string;
  className?: string;
}) {
  const inputref = useRef<HTMLSelectElement>(null);
  const resetHandler = () => {
    if (inputref.current) {
      inputref.current.value = defaultValue;
    }
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <label
        htmlFor="perPage"
        className="text-foreground/70 text-sm w-20 text-right"
      >
        {label}:
      </label>
      <select
        ref={inputref}
        name={paramName}
        id={paramName}
        defaultValue={defaultValue}
        onChange={(event) => filterHandler(paramName, event.target.value)}
        className="w-30 h-7 text-foreground/70 border rounded-sm border-foreground/30 outline-0"
      >
        {values.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <button
        onClick={() => {
          resetFilterHandler(paramName);
          resetHandler();
        }}
      >
        <CiFilter className="cursor-pointer text-2xl text-primary" />
      </button>
    </div>
  );
}
