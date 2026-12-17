import { CheckboxFilterProps } from "@/types";

export default function CheckboxFilter({
  filterHandler,
  paramName,
  label,
  className = "",
}: CheckboxFilterProps) {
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
      <label htmlFor={paramName} className="text-foreground/60">
        {label}
      </label>
    </div>
  );
}
