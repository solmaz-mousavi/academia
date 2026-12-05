import mongoose from "mongoose";

export type Lesson = {
      _id: mongoose.Types.ObjectId;
      title: string;
      duration: number;
      order: number;
      description?: string;
      video: string;
      attachment?: string;
    };