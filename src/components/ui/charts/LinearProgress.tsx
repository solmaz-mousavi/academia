import { LinearProgressProps } from "@/types/shared/chart.type";

export default function LinearProgress({
  total,
  completed,
  tag = "",
  className = "",
  color,
}: LinearProgressProps) {
  const progress = Math.round((completed / total) * 100) || 0;
  return (
    <div
      className={className}
      style={{ "--primary": color } as React.CSSProperties}
    >
      <div className="flex items-center justify-between">
        <p className="description text-primary">
          {completed} of {total} {tag} completed
        </p>

        <p className="text-end font-bold text-sm">{progress}%</p>
      </div>
      <div className="h-3 bg-background border border-gray/40 rounded-full">
        <div
          className="h-3 rounded-full bg-primary/50"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
