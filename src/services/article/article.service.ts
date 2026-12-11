import ArticleModel from "@/models/article/article.model";
import { ArticleType, ArticlesType } from "@/types/article.type";
import connectToDB from "@/utils/db";

export const getLimitedArticles = async (
  limit = 3,
): Promise<ArticlesType[]> => {
  try {
    await connectToDB();

    return await ArticleModel.find({})
      .select("title image description score reaction createdAt")
      .sort({ _id: -1 })
      .limit(limit)
      .populate("categoryID", "title")
      .populate("authorID", "username image")
      .populate("commentsCount")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get limited articles error:", error);
    return [];
  }
};

export const getArticles = async (): Promise<ArticlesType[]> => {
  try {
    await connectToDB();

    return await ArticleModel.find({})
      .select("title image description score reaction createdAt")
      .sort({ _id: -1 })
      .populate("categoryID", "title")
      .populate("authorID", "username image")
      .populate("commentsCount")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get limited articles error:", error);
    return [];
  }
};

export const getArticleInfo = async (
  id: string,
): Promise<ArticleType | null> => {
  try {
    await connectToDB();

    return await ArticleModel.findOne({ _id: id })
      .select("title image description score reaction createdAt")
      .populate("categoryID", "title")
      .populate("authorID", "username image")
      .populate({
        path: "comments",
        select: "message reaction documentID",
        options: { sort: { createdAt: -1 } },
        populate: {
          path: "userID",
          select: "image username role",
        },
      })
      .lean({ virtuals: true });

  } catch (error) {
    console.error("Get article error:", error);
    return null;
  }
};
