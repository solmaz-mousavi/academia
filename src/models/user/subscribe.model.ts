import mongoose from "mongoose";

const subscribeSchema = new mongoose.Schema(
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

const SubscribeModel = mongoose.models.Subscribe || mongoose.model("Subscribe", subscribeSchema);
export default SubscribeModel;
