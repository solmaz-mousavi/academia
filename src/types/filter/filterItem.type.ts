import {
  FilterHandlerType,
  ParamName,
  ResetFilterHandlerType,
} from "./filter.type";

export type CheckboxFilterProps = {
  filterHandler: FilterHandlerType<string>;
  paramName: ParamName;
  label: string;
  className?: string;
};

export type CourseStatusFilterProps = {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  className?: string;
};

export type NumberFilterProps = {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  paramName: ParamName;
  defaultValue: number;
  label: string;
  className?: string;
};

export type RangeFilterProps = {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  paramName: ParamName;
  label: string;
  maxRange: number;
  className?: string;
};

export type SearchFilterProps = {
  filterHandler: FilterHandlerType<string>;
  paramName: ParamName;
  defaultValue: string;
  className?: string;
};

export type SelectFilterProps = {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  paramName: ParamName;
  values: string[];
  defaultValue: string;
  label: string;
  className?: string;
};

export type ToggleFilterBtnProps = {
  showFilter: boolean;
  setShowFilter: React.Dispatch<React.SetStateAction<boolean>>;
  className?: string;
};

export type ViewValueType = "grid" | "list";

export type FilterRemoveProps = {
  resetFilterHandler: ResetFilterHandlerType;
  resetHandler: () => void;
  paramName: ParamName;
  className?: string;
};

export type FilterTopProps = 
{
  filterHandler: FilterHandlerType<string>;
  className?: string;
}
