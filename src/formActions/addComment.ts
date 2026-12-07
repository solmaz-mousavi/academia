"use server";
import { minLengthValidator, requiredValidator } from "@/validators/rules";
import validator from "@/validators/validator";
import CommentModel from "@/models/comment.model";
import connectToDB from "@/utils/db";
import { getUserInfo } from "@/services/user.service";

type SubscribeStateType = {
  message: string;
  error: { body?: string; form?: string } | undefined;
  fields: {
    body: FormDataEntryValue | null;
    documentID: FormDataEntryValue | null;
    documentName: FormDataEntryValue | null;
  };
};

export async function addComment(
  state: SubscribeStateType,
  payload: FormData
): Promise<SubscribeStateType> {
  // get data info ---------------------------------------------------
  const body = payload.get("body");
  const documentName = payload.get("documentName");
  const documentID = payload.get("documentID");

  const bodyValue = body?.toString().trim();

  const formValues = { body, documentID, documentName };

  // data validation -------------------------------------------------------
  if (!bodyValue) {
    return {
      message: "error",
      error: { body: "comment can not be empty." },
      fields: formValues,
    };
  }

  // data validation -------------------------------------------------------
  const bodyValidationError = validator(bodyValue, [
    requiredValidator(),
    minLengthValidator(3),
  ]);

  if (bodyValidationError) {
    return {
      message: "error",
      error: { body: "your message should be at leadt 3 chars." },
      fields: formValues,
    };
  }

  try {
    // connect to database ---------------------------------------------------
    connectToDB();

    // user existed before ---------------------------------------------------
    const user = await getUserInfo();
    if (!user) {
      return {
        message: "error",
        error: { form: "you should login first." },
        fields: formValues,
      };
    }

    // create comment --------------------------------------------------------
    await CommentModel.create({
      userID: user._id,
      body,
      documentID,
      documentName,
    });

    return {
      message: "success",
      error: undefined,
      fields: { body: "", documentID, documentName },
    };
  } catch {
    return {
      message: "error",
      error: { form: "something went wrong. Please try again." },
      fields: formValues,
    };
  }
}
