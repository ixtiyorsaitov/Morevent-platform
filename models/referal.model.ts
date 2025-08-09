import mongoose from "mongoose";

const ReferralSchema = new mongoose.Schema(
  {
    inviter_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    invited_user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: { type: String, enum: ["pending", "active"], default: "pending" },
    activated_at: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.Referral ||
  mongoose.model("Referral", ReferralSchema);
