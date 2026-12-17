"use client";
import { useRef, useState } from "react";
import { RangeFilterProps } from "@/types";
import FilterRemove from "../FilterRemove";

export default function RangeFilter({
  filterHandler,
  resetFilterHandler,
  paramName,
  label,
  maxRange,
  className = "",
}: RangeFilterProps) {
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
    <div className={`flex gap-2 items-center ${className}`}>
      <label htmlFor="perPage" className="label w-20 text-right">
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
        onClick={(event) => {
          filterHandler(paramName, event.currentTarget.value.toString());
          setValue(Number(event.currentTarget.value));
        }}
        className="accent-primary w-30"
      />
      <span className="description">{value}</span>
      <FilterRemove
        resetFilterHandler={resetFilterHandler}
        paramName={paramName}
        resetHandler={resetHandler}
      />
    </div>
  );
}
