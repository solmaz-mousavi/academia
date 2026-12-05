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
          className="w-full h-30 outline-0 border border-grayForeground rounded-sm py-2.5 px-2 bg-grayBackground/50 focus:border-primary text-sm text-foreground"
        />
        {error && <p className="text-red-600 text-sm font-light">{error}</p>}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export default Textarea;
