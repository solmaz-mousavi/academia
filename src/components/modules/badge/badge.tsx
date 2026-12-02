import React from "react";

export default function Badge({
  title,
  color = "red-600",
}: {
  title: string;
  color?: "red-600" | "turquoise";
}) {
  return (
    <div
      className={`absolute top-2 right-2 bg-${color} rounded-sm p-1.5 text-white text-xs z-10`}
    >
      <span>{title}</span>
    </div>
  );
}
