import { FilterHandlerType, ParamName } from "@/types/course/course.type";
import { CiGrid2H, CiGrid41 } from "react-icons/ci";

type ValueType = "grid" | "list";

export default function View({
  filterHandler,
}: {
  filterHandler: FilterHandlerType<ValueType>;
}) {
  const paramName: ParamName = "view";

  return (
    <div className="flex gap-3 text-4xl text-foreground/70 font-bold">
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
