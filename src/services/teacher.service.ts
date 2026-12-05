import connectToDB from "./db";
import CourseModel from "@/models/course";
import TopicModel from "@/models/topic";
import LessonModel from "@/models/lesson";
import CategoryModel from "@/models/category";
import UserModel from "@/models/user";
import { TeacherDataType } from "@/types/teacher.type";

export const getTeacherInfo = async (id: string) => {
  try {
    connectToDB();

    const teacher: TeacherDataType = await UserModel.findOne(
      { _id: id, role: "TEACHER" },
      "username email image bio education score createdAt",
    )
      .populate({
        path: "teachingCourseIDs",
        select: "title image price discountPercent score topicIDs commentIDs",
        model: CourseModel,
        populate: [
          {
            path: "categoryID",
            model: CategoryModel,
            select: "-_id title",
          },
          {
            path: "topicIDs",
            select: "",
            model: TopicModel,
            populate: {
              path: "lessonIDs",
              model: LessonModel,
              select: "duration",
            },
          },
        ],
      })
      .lean();

    if (!teacher) {
      return null;
    }
    return teacher;
  } catch {
    return null;
  }
};
