export type ParamName =
  | "view"
  | "search"
  | "page"
  | "perPage"
  | "category"
  | "sortBy"
  | "hasDiscount"
  | "maxPrice"
  | "status";

export type FilterHandlerType<T extends string> = (
  paramName: ParamName,
  value: T,
) => void;
export type ResetFilterHandlerType = (paramName: ParamName) => void;
