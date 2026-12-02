import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    order: { type: Number, required: true, min: 1 },
    desc: { type: String },
    courseID: { type: mongoose.Types.ObjectId, ref: "Course", required: true },
    lessonIDs: {
      type: [{ type: mongoose.Types.ObjectId, ref: "Lesson" }],
      default: [],
    },
  },
  { timestamps: true }
);

const model = mongoose.models.Topic || mongoose.model("Topic", schema);
export default model;
