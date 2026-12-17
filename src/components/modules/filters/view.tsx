import { FilterHandlerType, ParamName, ViewValueType } from "@/types";
import { CiGrid2H, CiGrid41 } from "react-icons/ci";

export default function View({
  filterHandler,
}: {
  filterHandler: FilterHandlerType<ViewValueType>;
}) {
  const paramName: ParamName = "view";

  return (
    <div className="flex gap-3 text-4xl text-foreground/60 font-bold">
      <CiGrid2H
        className="cursor-pointer"
        onClick={() => filterHandler(paramName, "list")}
      />
      <CiGrid41
        className="cursor-pointer"
        onClick={() => filterHandler(paramName, "grid")}
      />
    </div>
  );
}
