import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    documentID: { type: mongoose.Types.ObjectId, required: true },
    documentName: {
      type: String,
      required: true,
      enum: ["COURSE", "ARTICLE", "COMMENT"],
    },
    reaction: {
      type: String,
      enum: ["LIKE", "DISLIKE"],
    },
  },
  { timestamps: true },
);
schema.index({ userID: 1, documentID: 1, documentName: 1 }, { unique: true });
const model = mongoose.models.Reaction || mongoose.model("Reaction", schema);
export default model;
