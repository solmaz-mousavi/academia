import connectToDB from "@/utils/db";
import { emailValidator, requiredValidator } from "@/validators/rules";
import validator from "@/validators/validator";
import { NextRequest } from "next/server";
import SubscribeModel from "@/models/subscribe";

export async function GET() {
  try {
    // connect to database -------------------------------------------------
    connectToDB();

    // get all category info -----------------------------------------------
    const categories = await SubscribeModel.findOne({});
    return Response.json({ data: categories }, { status: 200 });
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  console.log(req);
  try {
    // connect to database -------------------------------------------------
    connectToDB();

    // get category info ---------------------------------------------------
    const body = await req.json();
    const { email } = body;

    console.log("email -- >", email);

    // data validation -----------------------------------------------------
    const emailValidationError = validator(email, [
      requiredValidator(),
      emailValidator(),
    ]);

    if (emailValidationError) {
      return Response.json({ message: "Data is not valid." }, { status: 422 });
    }

    // category not existed before -----------------------------------------
    const isCategoryExist = await SubscribeModel.findOne({
      email,
    });
    if (isCategoryExist) {
      return Response.json(
        { message: "The email subscribed before." },
        { status: 422 }
      );
    }

    // create category on database -----------------------------------------
    await SubscribeModel.create({ email });

    return Response.json(
      { message: "email subscribed successfully" },
      { status: 201 }
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
