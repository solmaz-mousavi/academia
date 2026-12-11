import LessonModel from '@/models/course/lesson.model';
import mongoose from "mongoose";

const topicSchema = new mongoose.Schema(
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

topicSchema.virtual("lessons", {
  ref: "Lesson",
  model: LessonModel,
  localField: "_id",
  foreignField: "topicID",
});

topicSchema.index({ courseID: 1, order: 1 }, { unique: true });

const TopicModel = mongoose.models.Topic || mongoose.model("Topic", topicSchema);
export default TopicModel;
