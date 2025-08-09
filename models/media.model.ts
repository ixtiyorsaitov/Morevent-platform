import mongoose from "mongoose";

const MediaSchema = new mongoose.Schema(
  {
    file_url: { type: String, required: true },
    file_type: { type: String, enum: ["image", "video"], required: true },
    linked_event_id: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  },
  { timestamps: true }
);

export default mongoose.models.Media || mongoose.model("Media", MediaSchema);
