import mongoose from "mongoose";

export type Lesson = {
		_id: mongoose.Types.ObjectId;
  title: string;
  order: number;
  video: string;
  duration: number;
  attachment?: string;
  desc?: string;
  topicID: mongoose.Types.ObjectId;
};