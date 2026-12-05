import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase:true,
      unique:true,
    },
  },
  { timestamps: true }
);

const model = mongoose.models.Subscribe || mongoose.model("Subscribe", schema);
export default model;
