import { TicketModel } from "@/models";
import connectToDB from "@/utils/db";

export const getUserTickets = async (userID: string) => {
  await connectToDB();

  return TicketModel.find({ userID })
    .sort({ updatedAt: -1 })
    .populate("assignedTo", "username role")
    .lean();
};