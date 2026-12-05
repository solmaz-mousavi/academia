import { cookies } from "next/headers";
import UserModel from "@/models/user.model";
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
  } catch (error) {
    console.error("Get user error:", error);
    return null;
  }
};

export const getTeachers = async () => {
  try {
    await connectToDB();
    return await UserModel.find({ role: "TEACHER" })
      .select("username image education bio score")
      .populate("teachingCoursesCount")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get teachers error:", error);
    return null;
  }
};


// export const getTeacherInfo = async (id: string) => {
//   try {
//     await connectToDB();

//     return await UserModel.findOne({ _id: id, role: "TEACHER" })
//       .select("username email image bio education score createdAt")
//       .populate({
//         path: "teachingCourseIDs",
//         select: "title image price discountPercent score topicIDs commentIDs",
//         model: CourseModel,
//         populate: [
//           {
//             path: "categoryID",
//             model: CategoryModel,
//             select: "-_id title",
//           },
//           {
//             path: "topicIDs",
//             select: "",
//             model: TopicModel,
//             populate: {
//               path: "lessonIDs",
//               model: LessonModel,
//               select: "duration",
//             },
//           },
//         ],
//       })
//       .lean({ virtuals: true });

//     if (!teacher) {
//       return null;
//     }
//     return teacher;
//   } catch {
//     return null;
//   }
// };
