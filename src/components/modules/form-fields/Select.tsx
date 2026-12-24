import InputError from "@/components/ui/error/InputError";
import { SelectProps } from "@/types/form/form.type";
import { forwardRef } from "react";

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      name,
      defaultValue = "",
      optioins,
      error,
      placeholder,
      onChange,
      onBlur,
      className = "",
    },
    ref,
  ) => {
    return (
      <div className="relative pb-4">
        <label className="font-semibold text-primary" htmlFor={name}>{placeholder}</label>
        <select
          ref={ref}
          name={name}
          id={name}
          onChange={onChange}
          onBlur={onBlur}
          className={`input ${className}`}
        >
          <option hidden value={defaultValue}>{defaultValue}</option>
          {optioins.map((item) => (
            <option key={item.value} value={item.value}>{item.label}</option>
          ))}
        </select>

        <InputError error={error} />
      </div>
    );
  },
);

Select.displayName = "Select";

export default Select;
