import ArticleModel from "@/models/article.model";
import connectToDB from "@/utils/db";

export const getLimitedArticles = async (limit = 3) => {
  try {
    await connectToDB();

    return await ArticleModel.find({})
      .select("title image description score likeCount dislikeCount createdAt")
      .sort({ _id: -1 })
      .limit(limit)
      .populate("categoryID", "title")
      .populate("authorID", "username image")
      .populate("commentsCount")
      .lean({ virtuals: true });

  } catch (error) {
    console.error("Get limited articles error:", error);
    return null;
  }

  // .populate({
  //   path: "categoryID",
  //   select: "-_id title",
  //   model: CategoryModel,
  // })
  // .populate({
  //   path: "authorID",
  //   select: "username image",
  //   model: UserModel,
  // })
};

export const getArticles = async () => {
  try {
    await connectToDB();

    return await ArticleModel.find({})
      .select("title image description score likeCount dislikeCount createdAt")
      .sort({ _id: -1 })
      .populate("categoryID", "title")
      .populate("authorID", "username image")
      .populate("commentsCount")
      .lean({ virtuals: true });

  } catch (error) {
    console.error("Get limited articles error:", error);
    return null;
  }

  // .populate({
  //   path: "categoryID",
  //   select: "-_id title",
  //   model: CategoryModel,
  // })
  // .populate({
  //   path: "authorID",
  //   select: "username image",
  //   model: UserModel,
  // })
};

export const getArticleInfo = async (id: string) => {
  try {
    await connectToDB();

    return await ArticleModel.findOne({ _id: id })
      .select("title image description score likeCount dislikeCount createdAt")
      .populate("categoryID", "title")
      .populate("authorID", "name")
      .populate("comments")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get article error:", error);
    return null;
  }
};
