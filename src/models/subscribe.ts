import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    email: {
      type: String,
      pattern: "[^@ \t\r\n]+@[^@ \t\r\n]+.[^@ \t\r\n]+",
      required: true,
    },
  },
  { timestamps: true }
);

const model = mongoose.models.Subscribe || mongoose.model("Subscribe", schema);
export default model;
