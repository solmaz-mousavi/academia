import { useState } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";

export default function Input({
  name,
  type = "text",
  defaultValue = "",
  error,
  placeholder,
}: {
  name: string;
  type: "text" | "password";
  defaultValue: string | undefined;
  error?: string;
  placeholder?: string;
}) {
  const [showPass, setShowPass] = useState(false);
  return (
    <div className="relative pb-4">
      <input
        type={showPass ? "text" : type}
        placeholder={placeholder}
        name={name}
        defaultValue={defaultValue}
        className="w-full outline-0 border border-turquoise rounded-sm py-2.5 px-5 bg-[#e6e6e6]/90 focus:border-[#e6e6e6] text-sm text-[#555]"
      />

      {error && <p className="text-red-600 text-sm font-light">{error}</p>}

      {type === "password" && (
        <span
          className="absolute top-2.5 right-5 text-2xl text-turquoise cursor-pointer"
          onClick={() => setShowPass((prev) => !prev)}
        >
          {showPass ? <BsEyeSlash /> : <BsEye />}
        </span>
      )}
    </div>
  );
}
