import mongoose, { Schema } from "mongoose";

const completedLessonSchema = new mongoose.Schema(
  {
    lessonID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lesson",
      required: true,
    },
    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);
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

    completedLessons: {
      type: [completedLessonSchema],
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
