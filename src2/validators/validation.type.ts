export type RulesType =
  | "REQUIRED"
  | "EMAIL"
  | "PHONE"
  | "PASSWORD"
  | "MAX_LENGTH"
  | "MIN_LENGTH"

export type ValueType = string | number | boolean | Date;
export type RuleObjectType = (val?: number ) => { type: RulesType, validatorValue?: number };