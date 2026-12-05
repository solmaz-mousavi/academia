import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true , unique:true},
    image: { type: String },
    courseIDs: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
      default: [],
    },
  },
  { timestamps: true }
);

const model = mongoose.models.Category || mongoose.model("Category", schema);
export default model;
