import connectToDB from "@/utils/db";
import SubscribeModel from "@/models/subscribe.model";

export const getSubscribes = async () => {
  try {
    await connectToDB();
    return await SubscribeModel.find({})
      .select("email createdAt")
      .sort({ _id: -1 })
      .lean();
  } catch (error) {
    console.error("Get subscribes error:", error);
    return [];
  }
};