import { ArticleDataType } from "@/types/article.type";
import connectToDB from "./db";
import ArticleModel from "@/models/article";
import CategoryModel from "@/models/category";
import UserModel from "@/models/user";

export const getArticles = async () => {
  try {
    connectToDB();

    const articles: ArticleDataType[] = await ArticleModel.find(
      {},
      "title image desc score createdAt commentIDs"
    )
      .populate({
        path: "categoryID",
        select: "-_id title",
        model: CategoryModel,
      })
      .populate({
        path: "authorID",
        select: "username image",
        model: UserModel,
      })
      .lean();

    if (!articles) {
      return [];
    }
    return articles;
  } catch {
    return [];
  }
};

export const getArticleInfo = async (id: string) => {
  try {
    connectToDB();

    const article: ArticleDataType = await ArticleModel.findOne(
      { _id: id },
      "title image desc score createdAt"
    )
      .populate({
        path: "categoryID",
        select: "-_id title",
        model: CategoryModel,
      })
      .populate({
        path: "authorID",
        select: "username image",
        model: UserModel,
      })
      .lean();

    if (!article) {
      return null;
    }
    return article;
  } catch {
    return null;
  }
};
