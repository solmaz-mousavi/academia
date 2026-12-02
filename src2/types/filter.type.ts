import { ParamName } from "./course.type";

export type FilterHandler = <T extends string>(
  paramName: ParamName,
  value: T
) => void;
export type ResetFilterHandler = (paramName: ParamName) => void;
