import { ButtonProps, VariantType } from "@/types";

export const variantMap: Record<VariantType, string> = {
  info: "bg-pure-background text-primary",
  success: "bg-primary text-white",
  danger: "bg-red-600 text-white",
  warning: "bg-yellow text-white",
};

export default function Button({
  type = "button",
  disable = false,
  variant = "success",
  children,
  onClick,
  className="",
}: ButtonProps) {
  return (
    <div className="w-full flex justify-end">
      <button
        type={type}
        disabled={disable}
        onClick={onClick}
        className={`w-fit px-8 rounded-md shadow-sm mt-5 py-3 cursor-pointer text-sm uppercase font-bold ${variantMap[variant]} ${className}`}
      >
        {children}
      </button>
    </div>
  );
}
