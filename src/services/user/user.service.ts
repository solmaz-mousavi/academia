import { UserModel } from "@/models";
import connectToDB from "@/utils/db";
import { verifyToken } from "@/utils/auth";
import { TeachersType, TeacherType, UserType } from "@/types";
import { cookies } from "next/headers";
import { ObjectId } from "mongoose";

export const getUserInfo = async (): Promise<UserType | null> => {
  try {
    await connectToDB();

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) return null;

    const tokenPayload = verifyToken(token);

    if (
      !tokenPayload ||
      typeof tokenPayload.userId !== "string" ||
      typeof tokenPayload.iat !== "number"
    )
      return null;

    const user = await UserModel.findById(tokenPayload.userId)
      .select("-password")
      .lean();
    if (!user) return null;

    if ((tokenPayload.tokenVersion ?? 0) !== (user.tokenVersion ?? 0))
      return null;

    if (
      user.passwordChangedAt &&
      tokenPayload.iat * 1000 < new Date(user.passwordChangedAt).getTime()
    )
      return null;

    return {
      ...user,
      _id: user._id.toString(),
      purchasedCourseIDs: user.purchasedCourseIDs?.map((i:ObjectId) => i.toString()),
    } as UserType;
  } catch (error) {
    console.error("Get user error:", error);
    return null;
  }
};

export const getTeachers = async (): Promise<TeachersType[]> => {
  try {
    await connectToDB();

    return await UserModel.find({ role: "TEACHER" })
      .select("username image education bio score")
      .populate("teachingCoursesCount")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get teachers error:", error);
    return [];
  }
};

export const getTeacherInfo = async (
  id: string,
): Promise<TeacherType | null> => {
  try {
    await connectToDB();

    return await UserModel.findOne({ _id: id, role: "TEACHER" })
      .select("username email image bio education")
      .lean();
  } catch (error) {
    console.error("Get teacher error:", error);
    return null;
  }
};
