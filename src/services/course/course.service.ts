import connectToDB from "@/utils/db";
import CourseModel from "@/models/course/course.model";
import CourseProgressModel from "@/models/course/courseProgress.model";
import { CourseProgress, CoursesType, CourseType } from "@/types/course/course.type";
import { getUserInfo } from "@/services/user/user.service";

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

export const getUserPurchasedCourses = async (): Promise<CourseProgress[]> => {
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
        courseProgress?.completedLessonIDs.length || 0;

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
