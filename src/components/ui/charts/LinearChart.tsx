"use client";
import { LineChartProps } from "@/types/shared/chart.type";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function LinearChart({
  data,
  formatter = (value) => [`${value} items`, "Completed"],
  color = "var(--primary)",
  className = "",
}: LineChartProps) {
  // const formatter = (value) => [`${value} lessons`, "Completed"];
  return (
    <div className={`w-full h-45 ${className}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="var(--background)"
          />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--gray-foreground)", fontSize: 12 }}
          />

          <YAxis
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--gray-foreground)", fontSize: 12 }}
          />

          <Tooltip
            contentStyle={{
              borderRadius: "10px",
              border: "1px solid var(--background)",
            }}
            formatter={formatter}
          />

          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={3}
            dot={{ r: 4, fill: color }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
