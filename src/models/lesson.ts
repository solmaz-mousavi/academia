import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    order: { type: Number, required: true, min: 1 },
    video: { type: String, required: true },
    duration: { type: Number, default: 0, min: 1 },
    attachment: { type: String },
    desc: { type: String },
    topicID: {
      type: mongoose.Types.ObjectId,
      ref: "Topic",
      required: true,
    },
  },
  { timestamps: true }
);

const model = mongoose.models.Lesson || mongoose.model("Lesson", schema);
export default model;
