import mongoose from "mongoose";

export type CategoryDataType = {
	_id: mongoose.Types.ObjectId;
  title: string;
  image?: string;
  courseIDs: mongoose.Types.ObjectId[];
};
