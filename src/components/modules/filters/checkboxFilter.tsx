import { FilterHandlerType, ParamName } from "@/types";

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
        className="checkbox"
      />
      <label htmlFor={paramName} className="label">
        {label}
      </label>
    </div>
  );
}
