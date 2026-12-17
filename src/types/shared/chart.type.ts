import {
  Formatter,
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";

export type LineChartProps = {
  data: {
    label: string;
    value: number;
  }[];
  formatter?: Formatter<ValueType, NameType>;
  color?: string;
  className?: string;
};

export type LinearProgressProps = {
  total: number;
  completed: number;
  tag?: string;
  className?: string;
  color?: string;
};

export type RoundProgressProps = {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  showLabel?: boolean;
  className?: string;
};
