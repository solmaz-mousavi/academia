import { RoundProgressProps } from "@/types/shared/chart.type";

export default function RoundProgress({
  value,
  max = 100,
  size = 80,
  strokeWidth = 10,
  color = "var(--primary)",
  trackColor = "var(--gray)",
  showLabel = true,
  className = "",
}: RoundProgressProps) {
  const percentage = Math.min(
    100,
    Math.max(0, (value / max) * 100)
  );

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference - (percentage / 100) * circumference;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />

        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-in-out"
        />
      </svg>

      {showLabel && (
        <span className="absolute text-lg font-bold tabular-nums">
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
}
