import connectToDB from "../utils/db";
import CategoryModel from "@/models/category";
import { CategoryDataType } from "@/types/category.type";

export const getCategories = async () => {
  try {
    connectToDB();

    const categories: CategoryDataType[] = await CategoryModel.find(
      {},
      "-_id title"
    ).lean();

    if (!categories) {
      return [];
    }
    return categories;
  } catch {
    return [];
  }
};
