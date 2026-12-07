import ReactionModel from "@/models/reaction.model";
import CourseModel from "@/models/course.model";
import ArticleModel from "@/models/article.model";
import CommentModel from "@/models/comment.model";

import { DocumentName } from "@/types";
import mongoose from "mongoose";

export const updateDocumentReaction = async (
  documentID: string,
  documentName: DocumentName | "COMMENT",
) => {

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
  
  const Model = documentName === "COURSE"
  ? CourseModel : documentName === "ARTICLE" ? 
  ArticleModel : CommentModel ;
  
 await Model.findByIdAndUpdate(documentID, {
    $set: { reaction },
  });
  
  return reaction;
};
