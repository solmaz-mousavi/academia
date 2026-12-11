import connectToDB from "@/utils/db";
import ContactModel from "@/models/user/contact.model";
import { ContactsType } from "@/types/user/contact.type";

export const getContacts = async (): Promise<ContactsType[]> => {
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
