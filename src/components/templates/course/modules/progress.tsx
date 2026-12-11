import LinkToDetails from "@/components/modules/links/linkToDetails";
import Link from "next/link";
import React from "react";

export default function Progress({
  totalLessons,
  completedLessons,
  progress,
  className,
}: {
  totalLessons: number;
  completedLessons: number;
  progress: number;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="description text-primary">
        {completedLessons} of {totalLessons} lessons completed.
      </p>

      <p className="text-end font-bold text-sm">{progress}%</p>
      <div className="h-3 bg-background border border-gray/40 rounded-full">
        <div
          className="h-3 rounded-full bg-primary/50"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}
