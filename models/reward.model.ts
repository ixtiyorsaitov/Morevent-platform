import mongoose from "mongoose";

const RewardSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["coupon", "free_entry", "gift"],
      required: true,
    },
    status: {
      type: String,
      enum: ["unclaimed", "claimed"],
      default: "unclaimed",
    },
    claimed_at: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.Reward || mongoose.model("Reward", RewardSchema);
