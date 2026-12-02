import mongoose from "mongoose";

export type Category = {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone?: string;
  body: string;
};
