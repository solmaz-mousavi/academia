import { NextRequest } from "next/server";
import UserModel from "@/models/user";
import connectToDB from "@/utils/db";
import validator from "@/validators/validator";
import {
  emailValidator,
  minLengthValidator,
  passwordValidator,
  phoneValidator,
  requiredValidator,
} from "@/validators/rules";
import { generateToken, hashPassword } from "@/utils/auth";

export async function POST(req: NextRequest) {
  try {
    // connect to database -------------------------------------------------
    connectToDB();

    // get user info -------------------------------------------------------
    const body = await req.json();
    const { name, email, phone, password, image, bio, education } = body;

    // data validation -----------------------------------------------------
    const nameValidationError = validator(name, [
      requiredValidator(),
      minLengthValidator(3),
    ]);

    let emailValidationError = "";
    if (email) {
      emailValidationError = validator(email, [emailValidator()]);
    }

    const phoneValidationError = validator(phone, [
      requiredValidator(),
      phoneValidator(),
    ]);

    const passwordValidationError = validator(password, [
      requiredValidator(),
      passwordValidator(),
    ]);

    if (
      nameValidationError ||
      emailValidationError ||
      phoneValidationError ||
      passwordValidationError
    ) {
      return Response.json({ message: "Data is not valid." }, { status: 422 });
    }

    // user not existed before -----------------------------------------------
    const isUserExist = await UserModel.findOne({
      $or: [{ email, phone }],
    });
    if (isUserExist) {
      return Response.json(
        { message: "The user exists before." },
        { status: 422 }
      );
    }

    // hash password ---------------------------------------------------------
    const hashedPassword = await hashPassword(password);

    // generate token --------------------------------------------------------
    const token = generateToken({ phone });

    // create user on database -----------------------------------------------
    await UserModel.create({
      name,
      email,
      phone,
      password: hashedPassword,
      image,
      bio,
      education,
      role: "STUDENT",
      score: 0,
      purchasedCourseIDs: [],
      teachingCourseIDs: [],
      ratedIDs: [],
    });

    // save token in cookies -------------------------------------------------
    return Response.json(
      { message: "User created successfully" },
      {
        status: 201,
        headers: {
          "Set-Cookie": `token=${token}; path=/; httpOnly=true; maxAge=60*60*24`,
        },
      }
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
