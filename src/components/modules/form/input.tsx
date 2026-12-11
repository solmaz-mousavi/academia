import { forwardRef, useState } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";

 type InputProps = {
  name: string;
  type?: "text" | "password";
  defaultValue?: string;
  error?: string;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  className?:string;
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      name,
      type = "text",
      defaultValue = "",
      error,
      placeholder,
      onChange,
      onBlur,
      className="",
    },
    ref,
  ) => {
    const [showPass, setShowPass] = useState(false);

    return (
      <div className="relative pb-4">
        <input
          ref={ref}
          name={name}
          type={showPass ? "text" : type}
          placeholder={placeholder}
          defaultValue={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
          className={`w-full outline-0 border border-grayForeground rounded-sm py-2.5 px-5 bg-grayBackground/50 focus:border-primary text-sm text-foreground ${className}`}
        />

        {error && <p className="text-red-600 text-sm font-light">{error}</p>}

        {type === "password" && (
          <button
            type="button"
            className="absolute top-2.5 right-5 text-2xl text-primary cursor-pointer outline-0"
            onClick={() => setShowPass((prev) => !prev)}
            aria-label={showPass ? "Hide password" : "Show password"}
          >
            {showPass ? <BsEyeSlash /> : <BsEye />}
          </button>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
