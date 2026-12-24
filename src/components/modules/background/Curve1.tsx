export default function Curve1({
  className = "w-full h-full",
  color = "var(--primary)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 545 344"
        className="w-full h-full"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="
        M 185 344
        C 220 278, 285 239, 352 229
        C 394 225, 408 209, 423 179
        C 445 132, 488 109, 545 106
        L 545 344
        Z
        "
          fill={color}
        />
      </svg>
    </div>
  );
}
