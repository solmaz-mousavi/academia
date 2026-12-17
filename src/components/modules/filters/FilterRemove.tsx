import { FilterRemoveProps } from "@/types";
import { CiFilter } from "react-icons/ci";

export default function FilterRemove({
  resetFilterHandler,
  paramName,
  resetHandler,
    className = "",
}: FilterRemoveProps) {
  return (
    <button
      onClick={() => {
        resetFilterHandler(paramName);
        resetHandler();
      }}
    >
      <CiFilter className={`cursor-pointer text-3xl text-primary font-bold ${className}`} />
    </button>
  );
}
