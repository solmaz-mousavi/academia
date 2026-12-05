"use server";
import connectToDB from "@/utils/db";
import { emailValidator, requiredValidator } from "@/validators/rules";
import validator from "@/validators/validator";
import SubscribeModel from "@/models/subscribe.model";

type SubscribeStateType = {
  message: string;
  error: undefined | { email: string };
  fields: { email: FormDataEntryValue | null };
};

export const subscribe = async (
  state: SubscribeStateType,
  payload: FormData
) => {
  // get data info ---------------------------------------------------
  const email = payload.get("email");
	const emailValue = email?.toString().trim();

  if (!emailValue) {
    return {
      message: "error",
      error: { email: "email is required" },
      fields: { email },
    };
  }
  try {
    // data validation ------------------------------------------------
    const emailValidationError = validator(emailValue, [
      requiredValidator(),
      emailValidator(),
    ]);

    if (emailValidationError) {
      return {
        message: "error",
        error: { email: "email is not valid" },
        fields: { email },
      };
    }

    await connectToDB();

    // data exists before ---------------------------------------------
    const isEmailExists = await SubscribeModel.findOne({ email: emailValue });
    if (isEmailExists) {
      return {
        message: "error",
        error: { email: "The email subscribed before" },
        fields: { email },
      };
    }

    // create data on database ---------------------------------------
    await SubscribeModel.create({ email: emailValue });

    return {
      message: "success",
      error: undefined,
      fields: { email: "" },
    };

  } catch {

    return {
      message: "error",
      error: { email: "Something went wrong. Please try again" },
      fields: { email },
    };
  }
};
