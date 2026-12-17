import { SmTitleProps } from "@/types/components/header.type";

export default function SmTitle({
  title,
  className = "",
  children,
}: SmTitleProps) {
  return (
    <h4
      className={`text-foregound/60 text-lg font-bold text-wrap ${className}`}
    >
      <div className="flex items-center gap-2">
        {title} {children}
      </div>
    </h4>
  );
}
