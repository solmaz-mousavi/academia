import LessonModel from '@/models/lesson.model';
import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    order: { type: Number, required: true, min: 1 },
    description: { type: String },
    courseID: { type: mongoose.Types.ObjectId, ref: "Course", required: true },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

schema.virtual("lessons", {
  ref: "Lesson",
  model: LessonModel,
  localField: "_id",
  foreignField: "topicID",
});

schema.index({ courseID: 1, order: 1 }, { unique: true });

const model = mongoose.models.Topic || mongoose.model("Topic", schema);
export default model;
