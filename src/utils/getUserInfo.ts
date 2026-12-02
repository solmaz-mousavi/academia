import connectToDB from "./db";
import { cookies } from "next/headers";
import UserModel from "@/models/user";
import { verifyToken } from "./auth";
import { UserDataType } from "@/types/user.type";

export const getUserInfo = async () => {
  try {
    connectToDB();
    const token = (await cookies()).get("token");
    if (!token) {
      return null;
    }
    const tokenPayload = verifyToken(token.value);
    if (typeof tokenPayload !== "object" || !("phone" in tokenPayload)) {
      return null;
    }
    const user : UserDataType|undefined|null = await UserModel.findOne(
      { phone: tokenPayload.phone },
      "-password"
    );
    if (!user) {
      return null;
    }
    return user;
  } catch {
    return null;
  }
};
