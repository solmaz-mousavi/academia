import connectToDB from "@/utils/db";
import ContactModel from "@/models/contact.model";

export const getContacts = async () => {
  try {
    await connectToDB();
    return await ContactModel.find({})
      .select("name email phone message read replied createdAt updatedAt")
      .sort({ updatedAt: -1 })
      .lean();
  } catch (error) {
    console.error("Get courses error:", error);
    return [];
  }
};

// export const getUnreadContacts = async () => {
//   try {
//     await connectToDB();
//     return await ContactModel.find({read: false || undefined })
//       .select("name email phone message read replied createdAt updatedAt")
//       .sort({ updatedAt: -1 })
//       .lean();
//   } catch (error) {
//     console.error("Get courses error:", error);
//     return [];
//   }
// };

// export const getWaitingContacts = async () => {
//   try {
//     await connectToDB();
//     return await ContactModel.find({replied: false || undefined})
//       .select("name email phone message read replied createdAt updatedAt")
//       .sort({ updatedAt: -1 })
//       .lean();
//   } catch (error) {
//     console.error("Get courses error:", error);
//     return [];
//   }
// };