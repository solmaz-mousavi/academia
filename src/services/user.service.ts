import { cookies } from "next/headers";
import UserModel from "@/models/user";
import connectToDB from "@/utils/db";
import { verifyToken } from "@/utils/auth";

export const getUserInfo = async () => {
  try {
    await connectToDB();

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return null;
    }

    const tokenPayload = verifyToken(token);

    if (!tokenPayload || typeof tokenPayload.userId !== "string") {
      return null;
    }

    const user = await UserModel.findById(tokenPayload.userId)
      .select("-password")
      .lean();

    return user;
  } catch {
    return null;
  }
};
