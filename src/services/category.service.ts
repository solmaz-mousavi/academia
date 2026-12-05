import connectToDB from "../utils/db";
import CategoryModel from "@/models/category.model";

export const getCategories = async () => {
  try {
    await connectToDB();

    return await CategoryModel.find({})
      .select("title image")
      .sort({ _id: -1 })
      .populate("coursesCount")
      .lean();
  } catch (error) {
    console.error("Get categories error:", error);
    return [];
  }
};

export const getCategoryInfo = async (id: string) => {
  try {
    await connectToDB();

    return await CategoryModel.findOne({ _id: id })
      .select("title image")
      .populate("courses")
      .lean();
  } catch (error) {
    console.error("Get categories error:", error);
    return [];
  }
};

// export const getCategoriesWithCourseCount = async () => {
//   try {
//     await connectToDB();

//     return await CategoryModel.aggregate([
//       {
//         $lookup: {
//           from: "courses",
//           let: { categoryId: "$_id" },
//           pipeline: [
//             {
//               $match: {
//                 $expr: {
//                   $eq: ["$categoryID", "$$categoryId"],
//                 },
//               },
//             },
//             {
//               $count: "count",
//             },
//           ],
//           as: "courses",
//         },
//       },
//       {
//         $project: {
//           _id: 0,
//           title: 1,
//           coursesCount: {
//             $ifNull: [
//               { $arrayElemAt: ["$courses.count", 0] },
//               0,
//             ],
//           },
//         },
//       },
//     ]);
//   } catch (error) {
//     console.error("Get categories error:", error);
//     return [];
//   }
// };
