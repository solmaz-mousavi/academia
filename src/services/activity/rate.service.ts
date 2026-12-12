import { Types } from "mongoose";
import RateModel from "@/models/activity/rate.model";
import CourseModel from "@/models/course/course.model";
import ArticleModel from "@/models/article/article.model";
import { DocumentName } from "@/types";
import connectToDB from "@/utils/db";
import { getUserInfo } from "@/services/user/user.service";

export const updateDocumentScore = async (
  documentID: string,
  documentName: DocumentName
):Promise<number> => {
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

export const getRates = async () => {
  try {
    await connectToDB();

    const user = await getUserInfo();
    if (!user) return [];

    return await RateModel.find({
      userID: user._id,
    })
    .select("documentID document documentName score updatedAt")
    .populate("document")
    .lean({ virtuals: true });
    
  } catch (error) {
    console.error("Get reactions error:", error);
    return [];
  }
};
