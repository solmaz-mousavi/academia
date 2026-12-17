export default function CourseStatusBadge({
  children,
  color,
  className="",
}: {
  children: React.ReactNode;
  color?: string;
  className?:string;
}) {
  return (
    <div
      className={`px-3 py-0.5 rounded-full shadow-md text-xs font-semibold text-primary bg-primary/20 ${className}`}
      style={{ "--primary": color } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
