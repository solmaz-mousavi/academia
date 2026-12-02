import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    userID: { type: mongoose.Types.ObjectId, ref: "User", required: true },
    body: { type: String, required: true },
    toUserID: { type: mongoose.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const model = mongoose.models.Message || mongoose.model("Message", schema);
export default model;
