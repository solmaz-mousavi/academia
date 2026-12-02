import { RulesType, RuleObjectType } from "@/validators/validation.type"

export const required: RulesType = "REQUIRED";
export const email: RulesType = "EMAIL";
export const phone: RulesType = "PHONE";
export const password: RulesType = "PASSWORD";
export const maxLength: RulesType = "MAX_LENGTH";
export const minLength: RulesType = "MIN_LENGTH";

export const requiredValidator: RuleObjectType = () => ({  type: required});
export const emailValidator: RuleObjectType = () => ({ type: email });
export const phoneValidator: RuleObjectType = () => ({ type: phone });
export const passwordValidator: RuleObjectType = () => ({ type: password });
export const maxLengthValidator: RuleObjectType = (max) => ({ type: maxLength, validatorValue:max });
export const minLengthValidator: RuleObjectType = (min) => ({ type: minLength, validatorValue:min });
