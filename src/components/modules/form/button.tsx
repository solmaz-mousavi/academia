export type VariantType = "info" | "success" | "danger" | "warning";
export const variantMap: Record<VariantType, string> = {
  info: "bg-gray text-foreground",
  success: "bg-primary text-white",
  danger: "bg-red-600 text-white",
  warning: "bg-yellow text-white",
};

export default function Button({
  type = "button",
  disable = false,
  variant = "success",
  children,
  className,
}: {
  type?: "button" | "submit";
  disable?: boolean;
  variant?: VariantType;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type={type}
      disabled={disable}
      className={`w-full rounded-sm mt-5 py-4 cursor-pointer text-sm uppercase font-bold ${variantMap[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
