import {
  required,
  email,
  phone,
  password,
  maxLength,
  minLength,
} from "./rules";
import { phonePattern, emailPattern, passwordPattern } from "./regex";
import { RulesType, ValueType } from "@/validators/validation.type";

export default function validator(
  inputValue: ValueType,
  validators: { type: RulesType; validatorValue?: number }[]
) {
  let error = "";
  validators.some((validator) => {
    const value = inputValue.toString().trim();
		
    switch (validator.type) {

			// required value validation
      case required: {
        if (value.trim().length === 0) {
          error = "This field is required.";
        }
        break;
      }

			// email validation
      case email: {
        if (!emailPattern.test(value)) {
          error = "The email is not valid.";
        }
        break;
      }

			// phone validation
      case phone: {
        if (!phonePattern.test(value)) {
          error = "The phone is not valid.";
        }
        break;
      }

			// password validation
      case password: {
        if (!passwordPattern.test(value)) {
          error =
            "The password must have minimum eight characters, at least one upper case and one lower case letter, one number and one special character.";
        }
        break;
      }

			// maximum length validation
      case maxLength: {
				if (
					validator?.validatorValue &&
          value.length > validator.validatorValue
        ) {
					error = `Maximum length is ${validator.validatorValue} characters.`;
        }
        break;
      }
			
			// minimum length validation
      case minLength: {
        if (
          validator?.validatorValue &&
          value.length < validator.validatorValue
        ) {
          error = `Minimum length is ${validator.validatorValue} characters.`;
        }
        break;
      }

      default: {
        break;
      }
    }
    return error !== "";
  });
  return error;
}
