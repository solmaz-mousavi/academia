import mongoose, { Schema } from "mongoose";

const courseProgressSchema = new mongoose.Schema(
  {
    userID: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    courseID: {
      type: Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    completedLessonIDs: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "Lesson",
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
);

courseProgressSchema.index({ userID: 1, courseID: 1 }, { unique: true });

const CourseProgressModel =
  mongoose.models.CourseProgress ||
  mongoose.model("CourseProgress", courseProgressSchema);

export default CourseProgressModel;
