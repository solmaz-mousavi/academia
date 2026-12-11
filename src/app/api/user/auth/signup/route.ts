import { NextRequest, NextResponse } from "next/server";
import UserModel from "@/models/user/user.model";
import connectToDB from "@/utils/db";
import { generateToken, hashPassword } from "@/utils/auth";
import { signupSchema } from "@/schemas/user/signup.schema";
import { validate } from "@/utils/validations";

export async function POST(req: NextRequest) {
  try {
    // get user info -------------------------------------------------------
    const body = await req.json();

    // data validation -----------------------------------------------------
    const result = validate(signupSchema, body);
    if (!result.success) {
      return Response.json(
        { message: "Data is not valid.", errors: result.errors },
        { status: 422 },
      );
    }

    const { username, email, phone, password } =
      result.data;

    // connect to database -------------------------------------------------
    await connectToDB();

    // user not existed before -----------------------------------------------
    const isUserExist = await UserModel.findOne({
      username,
    });
    if (isUserExist) {
      return Response.json(
        { message: "The user exists before." },
        { status: 409 },
      );
    }

    // hash password ---------------------------------------------------------
    const hashedPassword = await hashPassword(password);

    // create user on database -----------------------------------------------
    const user = await UserModel.create({
      username,
      email,
      phone,
      password: hashedPassword,
      bio:"",
      education:"",
      role: "STUDENT",
      score: 0,
      purchasedCourseIDs: [],
      teachingCourseIDs: [],
      ratedIDs: [],
    });

    // generate token --------------------------------------------------------
    const token = generateToken({ userId: user._id.toString() });

    // response --------------------------------------------------------------
    const response = NextResponse.json(
      { message: "User registered successfully." },
      { status: 201 },
    );

    // set cookie ------------------------------------------------------------
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
