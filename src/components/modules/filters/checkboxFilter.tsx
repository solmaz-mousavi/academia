import {
  FilterHandlerType,
  ParamName,
} from "@/types/course/course.type";

export default function CheckboxFilter({
  filterHandler,
  paramName,
  label,
  className,
}: {
  filterHandler: FilterHandlerType<string>;
  paramName: ParamName;
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex-center gap-2 ${className}`}>
      <input
        type="checkbox"
        name={paramName}
        id={paramName}
        onChange={(event) =>
          filterHandler(paramName, event.target.checked.toString())
        }
        className="w-5 h-5 rounded-sm shadow accent-primary"
      />
      <label
        htmlFor={paramName}
        className="text-foreground/70 text-sm"
      >
        {label}
      </label>
    </div>
  );
}
