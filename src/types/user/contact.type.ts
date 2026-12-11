import mongoose from "mongoose";

export type ContactsType = {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone?: string;
  message: string;
  read?: boolean;
  replied?: boolean;
  createdAt: Date;
  updatedAt: Date;
};
