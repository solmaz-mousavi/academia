import { Dispatch, SetStateAction } from "react";

export default function ToggleFilterBtn({
  showFilter,
  setShowFilter,
}: {
  showFilter: boolean;
  setShowFilter: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <button
      onClick={() => {
        setShowFilter((prev) => !prev);
      }}
      className="text-gray cursor-pointer mt-5"
    >
      {showFilter ? "hide" : "show other"} filters
    </button>
  );
}
