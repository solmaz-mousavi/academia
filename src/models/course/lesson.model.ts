import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    order: { type: Number, required: true, min: 1 },
    description: { type: String },
    video: { type: String, required: true },
    duration: { type: Number, default: 0, min: 1 },
    attachment: { type: String },
    topicID: {
      type: mongoose.Types.ObjectId,
      ref: "Topic",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);
lessonSchema.index({ topicID: 1, order: 1 }, { unique: true });
const LessonModel = mongoose.models.Lesson || mongoose.model("Lesson", lessonSchema);
export default LessonModel;
