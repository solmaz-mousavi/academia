import { ArticleDataType } from "@/types/article.type";
import ArticleModel from "@/models/article";
import CategoryModel from "@/models/category";
import UserModel from "@/models/user";
import connectToDB from "@/utils/db";

export const getArticles = async () => {
  try {
    await connectToDB();

    const articles: ArticleDataType[] = await ArticleModel.find(
      {},
      "title image desc score createdAt commentIDs",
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
    await connectToDB();

    const article: ArticleDataType = await ArticleModel.findOne(
      { _id: id },
      "title image desc score createdAt",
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

export const getLimitedArticles = async (limit = 3) => {
  try {
    await connectToDB();

    const articles: ArticleDataType[] = await ArticleModel.find(
      {},
      "title image desc score commentIDs createdAt",
    )
      .sort({ _id: -1 })
      .limit(limit)
      .populate("categoryID", "title")
      .populate("authorID", "name")
      .lean();

    if (!articles) {
      return null;
    }
    return articles;
  } catch {
    return null;
  }
};
