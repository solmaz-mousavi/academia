import { forwardRef } from "react";

type TextareaProps = {
  name: string;
  defaultValue?: string;
  error?: string;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;
};

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ name, defaultValue = "", error, placeholder, onChange, onBlur }, ref) => {
    return (
      <div className="relative pb-4">
        <textarea
          ref={ref}
          name={name}
          placeholder={placeholder}
          defaultValue={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
          className="input h-30"
        />
        {error && <p className="errorText">{error}</p>}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export default Textarea;
