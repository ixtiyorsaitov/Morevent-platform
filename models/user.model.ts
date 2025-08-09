import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String, unique: true, sparse: true },
    phone: { type: String, sparse: true },
    telegram_id: { type: String, sparse: true },
    avatar_url: { type: String },
    role: {
      type: String,
      enum: ["user", "premium", "bussiness"],
      default: "user",
    },
    referral_code: { type: String, unique: true },
    invited_by: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
