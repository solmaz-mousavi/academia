export default function Badge({
  color = "var(--error)",
  className = "",
  children,
}: {
  color?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`absolute top-2 right-2 bg-primary rounded-sm px-2 py-1 text-white text-xs z-5 ${className}`}
      style={{ "--primary": color } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
