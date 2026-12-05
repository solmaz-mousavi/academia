import React from "react";

export default function Badge({
  title,
  color = "red",
  className ="",
}: {
  title: string;
  color?: "red" | "primary";
  className?:string;
}) {
  const colorMap = {
    red:"bg-red-600",
    primary: "bg-primary",
  }
  return (
    <div
      className={`absolute top-2 right-2 ${colorMap[color]} rounded-sm p-1.5 text-white text-xs z-10 ${className}`}
    >
      <span>{title}</span>
    </div>
  );
}
