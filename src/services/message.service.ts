import connectToDB from "@/utils/db";
import SubscribeModel from "@/models/subscribe.model";

export const getMessages = async (id: string) => {
  try {
    await connectToDB();
    return await SubscribeModel.find({
      $or: [{ userID: id }, { toUserID: id }],
    })
      .select("userID toUserID message read createdAt updatedAt")
      .sort({ updatedAt: -1 })
      .lean();
  } catch (error) {
    console.error("Get messages error:", error);
    return [];
  }
};
