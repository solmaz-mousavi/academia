import mongoose from "mongoose";
import { unique } from "next/dist/build/utils";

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

