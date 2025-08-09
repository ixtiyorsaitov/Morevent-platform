import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    title: {
      uz: { type: String, required: true },
      ru: { type: String, required: true },
      en: { type: String, required: true },
    },
    description: {
      uz: { type: String },
      ru: { type: String },
      en: { type: String },
    },
    date_time: { type: Date, required: true },
    location_name: {
      uz: { type: String },
      ru: { type: String },
      en: { type: String },
    },
    location_lat: Number,
    location_lng: Number,
    category: {
      type: String,
      enum: ["event", "discount", "special"],
      required: true,
    },
    image_url: String,
    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Event || mongoose.model("Event", EventSchema);
