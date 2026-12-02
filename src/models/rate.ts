import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    score: { type: Number, required: true },
    documentID: { type: mongoose.Types.ObjectId, required: true },
    documentName: { type: String, required: true },
  },
  { timestamps: true }
);

const model = mongoose.models.Rate || mongoose.model("Rate", schema);
export default model;
