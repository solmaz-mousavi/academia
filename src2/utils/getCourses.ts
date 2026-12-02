import connectToDB from "./db";
import CourseModel from "@/models/course";
import TopicModel from "@/models/topic";
import LessonModel from "@/models/lesson";
import CategoryModel from "@/models/category";
import UserModel from "@/models/user";
import { CourseDataType } from "@/types/course.type";

export const getCourses = async () => {
  try {
    connectToDB();

    const courses: CourseDataType[] = await CourseModel.find(
      {},
      "title price discountPercent image score desc"
    )
      .sort({ _id: -1 })
      .populate({
        path: "categoryID",
        select: "-_id title",
        model: CategoryModel,
      })
      .populate({
        path: "teacherID",
        select: "username image",
        model: UserModel,
      })
      .populate({
        path: "topicIDs",
        select: "-_id title order",
        model: TopicModel,
        populate: {
          path: "lessonIDs",
          model: LessonModel,
          select: "-_id title order video duration attachment desc",
        },
      })
      .lean();

    if (!courses) {
      return [];
    }
    return courses;
  } catch {
    return [];
  }
};

export const getCourseInfo = async (id: string) => {
  try {
    connectToDB();

    const course: CourseDataType = await CourseModel.findOne(
      { _id: id },
      "title price discountPercent image score desc"
    )
      .populate({
        path: "categoryID",
        select: "-_id title",
        model: CategoryModel,
      })
      .populate({
        path: "teacherID",
        select: "username image",
        model: UserModel,
      })
      .populate({
        path: "topicIDs",
        select: "title order",
        model: TopicModel,
        populate: {
          path: "lessonIDs",
          model: LessonModel,
          select: "title order video duration attachment desc",
        },
      })
      .lean();

    if (!course) {
      return null;
    }
    return course;
  } catch {
    return null;
  }
};

export const getLimitedCoursesOnSale = async () => {
  try {
    connectToDB();

    const courses: CourseDataType[] = await CourseModel.find(
      {discountPercent: {$gt : 0}},
      "title image price discountPercent score"
    )    .sort({ discountPercent: -1 })
    .limit(4)
      .populate({
        path: "categoryID",
        select: "-_id title",
        model: CategoryModel,
      })
      .populate({
        path: "teacherID",
        select: "username image",
        model: UserModel,
      })
      .populate({
        path: "topicIDs",
        select: "-_id title order",
        model: TopicModel,
        populate: {
          path: "lessonIDs",
          model: LessonModel,
          select: "-_id title order video duration attachment desc",
        },
      })
      .lean();

    if (!courses) {
      return [];
    }
    return courses;
  } catch {
    return [];
  }
};
