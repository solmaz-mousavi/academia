import InputError from "@/components/ui/error/InputError";
import { TextareaProps } from "@/types";
import { forwardRef } from "react";

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      name,
      defaultValue = "",
      error,
      placeholder,
      onChange,
      onBlur,
      className = "",
    },
    ref,
  ) => {
    return (
      <div className={`relative pb-4 ${className}`}>
        <textarea
          ref={ref}
          name={name}
          placeholder={placeholder}
          defaultValue={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
          className="input h-30"
        />
        <InputError error={error} />
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export default Textarea;
