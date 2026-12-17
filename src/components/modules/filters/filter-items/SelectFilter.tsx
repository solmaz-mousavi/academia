"use client";
import { SelectFilterProps } from "@/types";
import { useRef } from "react";
import FilterRemove from "../FilterRemove";

export default function SelectFilter({
  filterHandler,
  resetFilterHandler,
  paramName,
  values,
  defaultValue,
  label,
  className = "",
}: SelectFilterProps) {
  const inputref = useRef<HTMLSelectElement>(null);
  const resetHandler = () => {
    if (inputref.current) {
      inputref.current.value = defaultValue;
    }
  };

  return (
    <div className={`flex items-center gap-2 px-4 ${className}`}>
      <label htmlFor="perPage" className="label shrink-0 text-right">
        {label}:
      </label>
      <select
        ref={inputref}
        name={paramName}
        id={paramName}
        defaultValue={defaultValue}
        onChange={(event) => filterHandler(paramName, event.target.value)}
        className="input bg-gray/10 text-foreground/60 min-w-40 flex-1"
      >
        {values.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <FilterRemove
        resetFilterHandler={resetFilterHandler}
        paramName={paramName}
        resetHandler={resetHandler}
      />
    </div>
  );
}
