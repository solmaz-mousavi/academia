import { ToggleFilterBtnProps } from "@/types";

export default function ToggleFilterBtn({
  showFilter,
  setShowFilter,
  className="",
}: ToggleFilterBtnProps) {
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
