import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/utils/db";
import UserModel from "@/models/user/user.model";
import { getUserInfo } from "@/services/user/user.service";
import { changePasswordSchema } from "@/schemas/user/changePassword.schema";
import { validate } from "@/utils/validations";
import { hashPassword, verifyPassword } from "@/utils/auth";

export async function PATCH(req: NextRequest) {
  try {
    await connectToDB();

    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = validate(changePasswordSchema, body);

    if (!validation.success) {
      return NextResponse.json({ errors: validation.errors }, { status: 422 });
    }

    const { currentPassword, newPassword } = validation.data;

    const currentUser = await UserModel.findById(user._id);

    if (!currentUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const isPasswordValid = await verifyPassword(
      currentPassword,
      currentUser.password,
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          errors: {
            currentPassword: ["Current password is incorrect."],
          },
        },
        { status: 400 },
      );
    }

    currentUser.password = await hashPassword(newPassword);
    currentUser.passwordChangedAt = new Date(
      (Math.floor(Date.now() / 1000) + 1) * 1000,
    );
    await currentUser.save();

    const response = NextResponse.json(
      { message: "Password changed successfully." },
      { status: 200 },
    );

    response.cookies.delete("token");

    return response;
  } catch (error) {
    console.error("Change password error:", error);

    return NextResponse.json(
      { message: "Something went wrong." },
      { status: 500 },
    );
  }
}
