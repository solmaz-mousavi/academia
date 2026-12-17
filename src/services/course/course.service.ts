import connectToDB from "@/utils/db";
import CourseModel from "@/models/course/course.model";
import CourseProgressModel from "@/models/course/courseProgress.model";
import {
  CourseProgress,
  CoursesType,
  CourseType,
} from "@/types/course/course.type";
import { getUserInfo } from "@/services/user/user.service";
import mongoose from "mongoose";

export const getDiscountCourses = async (limit = 4): Promise<CoursesType[]> => {
  try {
    await connectToDB();

    return await CourseModel.find({ discountPercent: { $gt: 0 } })
      .select("title price score discountPercent image")
      .sort({ discountPercent: -1 })
      .limit(limit)
      .populate("categoryID", "title")
      .populate("studentsCount")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get courses error:", error);
    return [];
  }
};

export const getCourses = async (): Promise<CoursesType[]> => {
  try {
    await connectToDB();

    return await CourseModel.find({})
      .select("title price discountPercent description image score reaction")
      .sort({ _id: -1 })
      .populate("categoryID", "title")
      .populate("teacherID", "username image")
      .populate("commentsCount")
      .populate({
        path: "topics",
        select: "-_id title",
        populate: {
          path: "lessons",
          select: "-_id title duration",
        },
      })
      .populate("studentsCount")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get courses error:", error);
    return [];
  }
};

export const getCourseInfo = async (id: string): Promise<CourseType | null> => {
  try {
    await connectToDB();

    return await CourseModel.findOne({ _id: id })
      .select("title price discountPercent description image score reaction")
      .populate("categoryID", "title")
      .populate("teacherID", "username image")
      .populate({
        path: "comments",
        options: { sort: { createdAt: -1 } },
        populate: {
          path: "userID",
          select: "image username role",
        },
      })
      .populate({
        path: "topics",
        select: "title order description",
        populate: {
          path: "lessons",
          select: "title order description video duration attachment",
        },
      })
      .populate("studentsCount")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get course error:", error);
    return null;
  }
};

export const getTeachingCourses = async (
  id: string,
): Promise<CoursesType[]> => {
  try {
    await connectToDB();
    return await CourseModel.find({ teacherID: id })
      .select("title price discountPercent description image score reaction")
      .sort({ _id: -1 })
      .populate("categoryID", "title")
      .populate("teacherID", "username image")
      .populate("commentsCount")
      .populate({
        path: "topics",
        select: "-_id title",
        populate: {
          path: "lessons",
          select: "-_id title duration",
        },
      })
      .populate("studentsCount")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get courses error:", error);
    return [];
  }
};

export const getUserCourses = async (): Promise<CourseProgress[]> => {
  try {
    await connectToDB();

    const user = await getUserInfo();
    if (!user) return [];

    const courses: CoursesType[] = await CourseModel.find({
      _id: { $in: user.purchasedCourseIDs },
    })
      .select("title image score reaction discountPercent")
      .populate("categoryID", "title")
      .populate("teacherID", "username image")
      .populate("commentsCount")
      .populate("studentsCount")
      .populate({
        path: "topics",
        select: "_id",
        populate: {
          path: "lessons",
          select: "_id duration",
        },
      })
      .lean({ virtuals: true });

    const progressList = await CourseProgressModel.find({
      userID: user._id,
      courseID: { $in: courses.map((course) => course._id) },
    }).lean();

    return courses.map((course) => {
      const totalLessons = course.topics.reduce(
        (total, topic) => total + topic.lessons.length,
        0,
      );

      const courseProgress = progressList.find(
        (item) => item.courseID.toString() === course._id.toString(),
      );

      const completedLessons: number =
        courseProgress?.completedLessons.length || 0;

      const progress = totalLessons
        ? Math.round((completedLessons / totalLessons) * 100)
        : 0;

      return {
        ...course,
        totalLessons,
        completedLessons,
        progress,
      };
    });
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const getUserPurchasedCourses = async (): Promise<CourseProgress[]> => {
  try {
    await connectToDB();

    const user = await getUserInfo();
    if (!user) return [];

    const courses: CoursesType[] = await CourseModel.find({
      _id: { $in: user.purchasedCourseIDs },
    })
      .select("title")
      .populate({
        path: "topics",
        select: "_id",
        populate: {
          path: "lessons",
          select: "_id duration",
        },
      })
      .lean({ virtuals: true });

    const progressList = await CourseProgressModel.find({
      userID: user._id,
      courseID: { $in: courses.map((course) => course._id) },
    }).lean();

    return courses.map((course) => {
      const totalLessons = course.topics.reduce(
        (total, topic) => total + topic.lessons.length,
        0,
      );

      const courseProgress = progressList.find(
        (item) => item.courseID.toString() === course._id.toString(),
      );

      const completedLessons: number =
        courseProgress?.completedLessons.length || 0;

      const progress = totalLessons
        ? Math.round((completedLessons / totalLessons) * 100)
        : 0;

      return {
        ...course,
        totalLessons,
        completedLessons,
        progress,
      };
    });
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const getLimitedUserPurchasedCourses = async (): Promise<
  CourseProgress[]
> => {
  try {
    await connectToDB();

    const user = await getUserInfo();
    if (!user) return [];

    const courses: CoursesType[] = await CourseModel.find({
      _id: { $in: user.purchasedCourseIDs },
    })
      .limit(2)
      .select("title")
      .populate("categoryID", "title")
      .populate({
        path: "topics",
        select: "_id",
        populate: {
          path: "lessons",
          select: "_id duration",
        },
      })
      .lean({ virtuals: true });

    const progressList = await CourseProgressModel.find({
      userID: user._id,
      courseID: { $in: courses.map((course) => course._id) },
    }).lean();

    return courses.map((course) => {
      const totalLessons = course.topics.reduce(
        (total, topic) => total + topic.lessons.length,
        0,
      );

      const courseProgress = progressList.find(
        (item) => item.courseID.toString() === course._id.toString(),
      );

      const completedLessons: number =
        courseProgress?.completedLessons.length || 0;

      const progress = totalLessons
        ? Math.round((completedLessons / totalLessons) * 100)
        : 0;

      return {
        ...course,
        totalLessons,
        completedLessons,
        progress,
      };
    });
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const getMonthlyCourseProgress = async (userID: string) => {
  await connectToDB();

  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);
  sixMonthsAgo.setHours(0, 0, 0, 0);

  const result = await CourseProgressModel.aggregate([
    { $match: { userID: new mongoose.Types.ObjectId(userID) } },
    { $unwind: "$completedLessons" },
    { $match: { "completedLessons.completedAt": { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: {
          year: { $year: "$completedLessons.completedAt" },
          month: { $month: "$completedLessons.completedAt" },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const monthlyData = Array.from({ length: 6 }, (_, index) => {
  const date = new Date();
  date.setDate(1);
  date.setHours(0, 0, 0, 0);
  date.setMonth(date.getMonth() - (5 - index));

  const year = date.getFullYear();
  const month = date.getMonth() + 1;

  const item = result.find(
    (item) => item._id.year === year && item._id.month === month,
  );

  return {
    month: date.toLocaleString("en-US", { month: "short" }),
    year,
    count: item?.count ?? 0,
  };
});

return monthlyData;
};
