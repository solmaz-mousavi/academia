import mongoose from "mongoose";

const schema = new mongoose.Schema(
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
schema.index({ topicID: 1, order: 1 }, { unique: true });
const model = mongoose.models.Lesson || mongoose.model("Lesson", schema);
export default model;
