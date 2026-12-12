import CommentModel from "@/models/activity/comment.model";
import connectToDB from "@/utils/db";
import { getUserInfo } from "@/services/user/user.service";

export const getComments = async () => {
  try {
    await connectToDB();

    const user = await getUserInfo();
    if (!user) return [];

    return await CommentModel.find({
      userID: user._id,
    })
    .select("documentID document documentName message reaction createdAt")
    .populate("document")
    .lean({ virtuals: true });
    
  } catch (error) {
    console.error("Get comments error:", error);
    return [];
  }
};
