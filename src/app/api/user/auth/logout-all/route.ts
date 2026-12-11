import { NextResponse } from "next/server";
import connectToDB from "@/utils/db";
import UserModel from "@/models/user/user.model";
import { getUserInfo } from "@/services/user/user.service";

export async function POST() {
  try {
    await connectToDB();

    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    await UserModel.findByIdAndUpdate(user._id, {
      $inc: { tokenVersion: 1 },
    });

    const response = NextResponse.json(
      { message: "Logged out from all devices successfully." },
      { status: 200 }
    );

    response.cookies.delete("token");

    return response;
  } catch (error) {
    console.error("Logout all error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}