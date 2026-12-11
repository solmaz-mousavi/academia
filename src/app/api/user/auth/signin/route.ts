import { NextRequest, NextResponse } from "next/server";
import UserModel from "@/models/user/user.model";
import connectToDB from "@/utils/db";
import { generateToken, verifyPassword } from "@/utils/auth";
import { validate } from "@/utils/validations";
import { signinSchema } from "@/schemas/user/signin.schema";

export async function POST(req: NextRequest) {
  try {
    // get user info ---------------------------------------------------------
    const body = await req.json();

    // data validation -----------------------------------------------------
    const result = validate(signinSchema, body);
    if (!result.success) {
      return Response.json(
        { message: "Data is not valid.", errors: result.errors },
        { status: 422 },
      );
    }

    const { username, password } = result.data;
    // connect to database ---------------------------------------------------
    await connectToDB();
    // find user ----------------------------------------------
    const user = await UserModel.findOne({ username });
    if (!user) {
      return Response.json(
        { message: "Username or password is not correct." },
        { status: 401 },
      );
    }
    // verify password ------------------------------------------------------
    const verifiedPassword = await verifyPassword(password, user.password);
    if (!verifiedPassword) {
      return Response.json(
        { message: "Username or password is not correct." },
        { status: 401 },
      );
    }
    // generate token ------------------------------------------------------
    const token = generateToken({
      userId: user._id.toString(),
      tokenVersion: user.tokenVersion ?? 0,
    });
    // response --------------------------------------------------------------
    const response = NextResponse.json(
      { message: "User logged in successfully." },
      { status: 200 },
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
