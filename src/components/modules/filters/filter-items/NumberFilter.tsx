"use client";
import { NumberFilterProps } from "@/types";
import { useRef } from "react";
import FilterRemove from "../FilterRemove";

export default function NumberFilter({
  filterHandler,
  resetFilterHandler,
  paramName,
  defaultValue,
  label,
  className = "",
}: NumberFilterProps) {
  const inputref = useRef<HTMLInputElement>(null);
  const resetHandler = () => {
    if (inputref.current) {
      inputref.current.value = defaultValue.toString();
    }
  };

  return (
    <div className={`flex gap-2 items-center ${className}`}>
      <label htmlFor="perPage" className="label">
        {label}:
      </label>
      <input
        ref={inputref}
        name={paramName}
        id={paramName}
        defaultValue={defaultValue}
        onChange={(event) => filterHandler(paramName, event.target.value)}
        className="filter"
      />
      <FilterRemove
        resetFilterHandler={resetFilterHandler}
        paramName={paramName}
        resetHandler={resetHandler}
      />
    </div>
  );
}
