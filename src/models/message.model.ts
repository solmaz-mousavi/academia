import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    userID: { type: mongoose.Types.ObjectId, ref: "User", required: true },
    toUserID: { type: mongoose.Types.ObjectId, ref: "User", required: true },
    message: { type: String, required: true },
    read:{type: Boolean },
  },
  { timestamps: true }
);

const model = mongoose.models.Message || mongoose.model("Message", schema);
export default model;
