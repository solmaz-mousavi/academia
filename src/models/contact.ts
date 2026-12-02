import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      required: true,
      pattern: "[^@ \t\r\n]+@[^@ \t\r\n]+.[^@ \t\r\n]+",
    },
    phone: {
      type: String,
      pattern: "^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$",
    },
    body: { type: String, required: true },
  },
  { timestamps: true }
);

const model = mongoose.models.Contact || mongoose.model("Contact", schema);
export default model;
