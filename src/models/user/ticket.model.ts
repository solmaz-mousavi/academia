import mongoose, { Schema } from "mongoose";

const ticketSchema = new Schema(
  {
    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    category: {
      type: String,
      enum: ["GENERAL", "ACCOUNT", "COURSE", "PAYMENT", "TECHNICAL", "OTHER"],
      required: true,
    },

    priority: {
      type: String,
      enum: ["LOW", "NORMAL", "HIGH"],
      default: "NORMAL",
    },

    status: {
      type: String,
      enum: ["OPEN", "IN_PROGRESS", "ANSWERED", "CLOSED"],
      default: "OPEN",
    },

    userID: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    lastMessageAt: {
      type: Date,
      default: Date.now,
    },

    closedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

ticketSchema.index({ userID: 1, createdAt: -1 });
ticketSchema.index({ status: 1, createdAt: -1 });

const TicketModel =
  mongoose.models.Ticket || mongoose.model("Ticket", ticketSchema);

export default TicketModel;
