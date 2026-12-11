import { CategoriesType } from "@/types/course/category.type";
import CategoryModel from "@/models/course/category.model";
import connectToDB from "@/utils/db";

export const getCategories = async (): Promise<CategoriesType[]> => {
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
