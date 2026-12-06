import { Types } from "mongoose";

import RateModel from "@/models/rate.model";
import CourseModel from "@/models/course.model";
import ArticleModel from "@/models/article.model";

import { DocumentName } from "@/types";

export const updateDocumentScore = async (
  documentID: string,
  documentName: DocumentName
) => {
  const result = await RateModel.aggregate([
    {
      $match: {
        documentID: new Types.ObjectId(documentID),
        documentName,
      },
    },
    {
      $group: {
        _id: null,
        averageScore: { $avg: "$score" },
      },
    },
  ]);

  const score = result[0]?.averageScore ?? 0;

  const Model = documentName === "COURSE"
    ? CourseModel
    : ArticleModel;

  await Model.findByIdAndUpdate(documentID, {
    $set: { score },
  });

  return score;
};