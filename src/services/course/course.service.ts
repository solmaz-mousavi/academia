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
import {
  normalizeCourseParams,
  SearchParams,
} from "@/filtering/courseFiltering";
import { CategoryModel } from "@/models";
import { DEFAULT_PERPAGE } from "@/configs/filters";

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

// export const getCourses = async (): Promise<CoursesType[]> => {
//   try {
//     await connectToDB();

//     return await CourseModel.find({})
//       .select("title price discountPercent description image score reaction")
//       .sort({ _id: -1 })
//       .populate("categoryID", "title")
//       .populate("teacherID", "username image")
//       .populate("commentsCount")
//       .populate({
//         path: "topics",
//         select: "-_id title",
//         populate: {
//           path: "lessons",
//           select: "-_id title duration",
//         },
//       })
//       .populate("studentsCount")
//       .lean({ virtuals: true });
//   } catch (error) {
//     console.error("Get courses error:", error);
//     return [];
//   }
// };

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function getCourses(searchParams: SearchParams) {
  try {
    await connectToDB();

    const params = normalizeCourseParams(searchParams);

    const filter: Record<string, unknown> = {};

    // Search
    if (params.search) {
      filter.title = { $regex: escapeRegex(params.search), $options: "i" };
    }

    // Category
    if (params.category !== "all") {
      const category = await CategoryModel.findOne({
        title: params.category,
      }).select("_id");

      if (!category) {
        return {
          data: [],
          pagination: {
            totalItems: 0,
            totalPages: 0,
            currentPage: params.page,
            perPage: params.perPage,
          },
        };
      }

      filter.categoryID = category._id;
    }

    // Discount
    if (params.hasDiscount) {
      filter.discountPercent = { $gt: 0 };
    }

    // Final price
    if (params.maxPrice !== undefined) {
      filter.$expr = {
        $lte: [
          {
            $multiply: [
              "$price",
              { $subtract: [1, { $divide: ["$discountPercent", 100] }] },
            ],
          },
          params.maxPrice,
        ],
      };
    }

    const sortOptions: Record<string, Record<string, 1 | -1>> = {
      recent: { _id: -1 },
      "best score": { score: -1, _id: -1 },
      "max discount": { discountPercent: -1, _id: -1 },
      "max price": { finalPrice: -1, _id: -1 },
      "min price": { finalPrice: 1, _id: -1 },
    };

    const skip = (params.page - 1) * params.perPage;

    const [totalItems, courses] = await Promise.all([
      CourseModel.countDocuments(filter),

      CourseModel.aggregate([
        { $match: filter },
        {
          $addFields: {
            finalPrice: {
              $multiply: [
                "$price",
                { $subtract: [1, { $divide: ["$discountPercent", 100] }] },
              ],
            },
          },
        },
        { $sort: sortOptions[params.sortBy] },
        { $skip: skip },
        { $limit: params.perPage },
        { $project: { finalPrice: 0 } },
      ]),
    ]);

    const data = await CourseModel.populate(courses, [
      { path: "categoryID", select: "title" },
      { path: "teacherID", select: "username image" },
      { path: "commentsCount" },
      {
        path: "topics",
        select: "-_id title",
        populate: { path: "lessons", select: "-_id title duration" },
      },
      { path: "studentsCount" },
    ]);

    return {
      data,
      pagination: {
        totalItems,
        totalPages: Math.ceil(totalItems / params.perPage),
        currentPage: params.page,
        perPage: params.perPage,
      },
    };
  } catch (error) {
    console.error("Get courses error:", error);

    return {
      data: [],
      pagination: {
        totalItems: 0,
        totalPages: 0,
        currentPage: 1,
        perPage: DEFAULT_PERPAGE,
      },
    };
  }
}

export async function getMaxCoursePrice(): Promise<number> {
  try {
    await connectToDB();

    const result = await CourseModel.aggregate([
      {
        $addFields: {
          finalPrice: {
            $multiply: [
              "$price",
              {
                $subtract: [
                  1,
                  {
                    $divide: [
                      { $ifNull: ["$discountPercent", 0] },
                      100,
                    ],
                  },
                ],
              },
            ],
          },
        },
      },
      {
        $group: {
          _id: null,
          maxPrice: { $max: "$finalPrice" },
        },
      },
    ]);

    return result[0]?.maxPrice ?? 0;
  } catch (error) {
    console.error("Get max course price error:", error);
    return 0;
  }
}













// تمام
export const getCourseInfo = async (id: string): Promise<CourseType | null> => {
  try {
    await connectToDB();

    const user = await getUserInfo();

    const course: CourseType = await CourseModel.findOne({ _id: id })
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

    const progressList = await CourseProgressModel.find({
      userID: user?._id,
      courseID: { $in: course._id },
    }).lean();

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
  } catch (error) {
    console.error("Get course error:", error);
    return null;
  }
};

export const getCourseComments = async (
  id: string,
): Promise<CourseType | null> => {
  try {
    await connectToDB();

    return await CourseModel.findOne({ _id: id })
      .select("")
      .populate({
        path: "comments",
        options: { sort: { createdAt: -1 } },
        populate: {
          path: "userID",
          select: "image username role",
        },
      })
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get course error:", error);
    return null;
  }
};

export const getCourseNotes = async (
  id: string,
): Promise<CourseType | null> => {
  try {
    await connectToDB();

    return await CourseModel.findOne({ _id: id }).select("description").lean();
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
      label: `${year}, ${date.toLocaleString("en-US", { month: "short" })}`,
      value: item?.count ?? 0,
    };
  });

  return monthlyData;
};

export const getMostPopularCourses = async (
  limit = 2,
): Promise<CoursesType[]> => {
  try {
    await connectToDB();

    return await CourseModel.aggregate([
      // Get students
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "purchasedCourseIDs",
          as: "students",
        },
      },

      // Get teacher
      {
        $lookup: {
          from: "users",
          localField: "teacherID",
          foreignField: "_id",
          pipeline: [
            {
              $project: {
                username: 1,
                image: 1,
              },
            },
          ],
          as: "teacher",
        },
      },

      // Calculate students count
      {
        $addFields: {
          studentsCount: { $size: "$students" },
          teacherID: { $arrayElemAt: ["$teacher", 0] },
        },
      },

      // Sort courses
      {
        $sort: {
          studentsCount: -1,
          score: -1,
        },
      },

      { $limit: limit },

      // Select fields
      {
        $project: {
          title: 1,
          price: 1,
          discountPercent: 1,
          description: 1,
          image: 1,
          score: 1,
          reaction: 1,
          categoryID: 1,
          teacherID: 1,
          studentsCount: 1,
        },
      },
    ]);
  } catch (error) {
    console.error("Get popular courses error:", error);
    return [];
  }
};
