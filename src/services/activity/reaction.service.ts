import ReactionModel from "@/models/activity/reaction.model";
import CourseModel from "@/models/course/course.model";
import ArticleModel from "@/models/article/article.model";
import CommentModel from "@/models/activity/comment.model";

import { DocumentName } from "@/types";
import mongoose from "mongoose";
import { ReactionDataType } from "@/types/activity/reaction.type";
import connectToDB from "@/utils/db";
import { getUserInfo } from "@/services/user/user.service";

export const updateDocumentReaction = async (
  documentID: string,
  documentName: DocumentName | "COMMENT",
): Promise<ReactionDataType> => {
  const result = await ReactionModel.aggregate([
    {
      $match: {
        documentID: new mongoose.Types.ObjectId(documentID),
        documentName,
      },
    },
    {
      $group: {
        _id: null,
        likeCount: {
          $sum: { $cond: [{ $eq: ["$reaction", "LIKE"] }, 1, 0] },
        },
        dislikeCount: {
          $sum: { $cond: [{ $eq: ["$reaction", "DISLIKE"] }, 1, 0] },
        },
      },
    },
  ]);
  const reaction = {
    likeCount: result[0]?.likeCount ?? 0,
    dislikeCount: result[0]?.dislikeCount ?? 0,
  };

  const Model =
    documentName === "COURSE"
      ? CourseModel
      : documentName === "ARTICLE"
        ? ArticleModel
        : CommentModel;

  await Model.findByIdAndUpdate(documentID, {
    $set: { reaction },
  });

  return reaction;
};

export const getReactions = async () => {
  try {
    await connectToDB();

    const user = await getUserInfo();
    if (!user) return [];

    return await ReactionModel.find({
      userID: user._id,
      documentName: { $ne: "COMMENT" },
    })
      .select("documentID document documentName reaction updatedAt")
      .populate("document")
      .lean({ virtuals: true });
  } catch (error) {
    console.error("Get reactions error:", error);
    return [];
  }
};
