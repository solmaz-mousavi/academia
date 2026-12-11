import { Dispatch, SetStateAction } from "react";

export default function ToggleFilterBtn({
  showFilter,
  setShowFilter,
  className,
}: {
  showFilter: boolean;
  setShowFilter: Dispatch<SetStateAction<boolean>>;
  className?:string;
}) {
  return (
    <button
      onClick={() => {
        setShowFilter((prev) => !prev);
      }}
      className={`text-primary cursor-pointer mt-5 ${className}`}
    >
      {showFilter ? "Hide" : "More Filters"}
    </button>
  );
}
