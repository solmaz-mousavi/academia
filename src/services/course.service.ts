import connectToDB from "@/utils/db";
import CourseModel from "@/models/course.model";

export const getDiscountCourses = async (limit = 4) => {
  try {
    await connectToDB();
    return await CourseModel.find({ discountPercent: { $gt: 0 } })
      .select("title price score discountPercent image")
      .sort({ discountPercent: -1 })
      .limit(limit)
      .populate("categoryID", "title")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get courses error:", error);
    return [];
  }
};

export const getCourses = async () => {
  try {
    await connectToDB();
    return await CourseModel.find({})
      .select(
        "title price discountPercent description image score likeCount dislikeCount",
      )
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
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get courses error:", error);
    return [];
  }
};

export const getCourseInfo = async (id: string) => {
  try {
    await connectToDB();

    return await CourseModel.findOne({ _id: id })
      .select(
        "title price discountPercent description image score likeCount dislikeCount",
      )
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
      .lean({ virtuals: true });
  } catch {
    return null;
  }
};

// export const getCourses = async () => {
//   try {
//     await connectToDB();

//     return await CourseModel.aggregate([
//       {
//         $lookup: {
//           from: "categories",
//           localField: "categoryID",
//           foreignField: "_id",
//           pipeline: [{ $project: { title: 1 } }],
//           as: "categoryID",
//         },
//       },
//       {
//         $lookup: {
//           from: "users",
//           localField: "teacherID",
//           foreignField: "_id",
//           pipeline: [{ $project: { username: 1, image: 1 } }],
//           as: "teacherID",
//         },
//       },
//       {
//         $lookup: {
//           from: "topics",
//           let: { courseID: "$_id" },
//           pipeline: [
//             {
//               $match: {
//                 $expr: { $eq: ["$courseID", "$$courseID"] },
//               },
//             },
//             {
//               $lookup: {
//                 from: "lessons",
//                 let: { topicID: "$_id" },
//                 pipeline: [
//                   {
//                     $match: {
//                       $expr: { $eq: ["$topicID", "$$topicID"] },
//                     },
//                   },
//                   {
//                     $sort: { order: 1 },
//                   },
//                   {
//                     $project: {
//                       _id: 0,
//                       title: 1,
//                       order: 1,
//                       video: 1,
//                       duration: 1,
//                       attachment: 1,
//                       description: "$desc",
//                     },
//                   },
//                 ],
//                 as: "lessons",
//               },
//             },
//             {
//               $sort: { order: 1 },
//             },
//             {
//               $project: {
//                 _id: 0,
//                 title: 1,
//                 order: 1,
//                 lessons: 1,
//               },
//             },
//           ],
//           as: "topics",
//         },
//       },
//       {
//         $addFields: {
//           lessonsCount: {
//             $sum: {
//               $map: {
//                 input: "$topics",
//                 as: "topic",
//                 in: { $size: "$$topic.lessons" },
//               },
//             },
//           },
//           totalDuration: {
//             $sum: {
//               $map: {
//                 input: "$topics",
//                 as: "topic",
//                 in: { $sum: "$$topic.lessons.duration" },
//               },
//             },
//           },
//         },
//       },
//       {
//         $project: {
//           title: 1,
//           price: 1,
//           discountPercent: 1,
//           image: 1,
//           score: 1,
//           description: 1,
//           categoryID: { $arrayElemAt: ["$categoryID", 0] },
//           teacherID: { $arrayElemAt: ["$teacherID", 0] },
//           topics: 1,
//           lessonsCount: 1,
//           totalDuration: 1,
//         },
//       },
//       { $sort: { _id: -1 } },
//     ]);
//   } catch (error) {
//     console.error("Get courses error:", error);
//     return [];
//   }
// };
