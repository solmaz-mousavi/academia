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
          className={`input ${className}`}
        />

        {error && <p className="errorText">{error}</p>}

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
