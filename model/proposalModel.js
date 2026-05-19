import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema(
  {
    freelancer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    coverLetter: {
      type: String,
      required: [true, "Cover letter is required"],
      trim: true,
    },

    bidAmount: {
      type: Number,
      required: [true, "Bid amount is required"],
    },

    deliveryTime: {
      type: Number,
      required: [true, "Delivery time is required"],
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

const Proposal = mongoose.model("Proposal", proposalSchema);

export default Proposal;