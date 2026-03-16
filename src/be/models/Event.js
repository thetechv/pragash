import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
      maxlength: 150,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000,
    },

    eventDate: {
      type: Date,
      required: [true, "Event date is required"],
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: 250,
    },

    // Multiple image attachments
    images: [
      {
        url: {
          type: String,
          required: true,
        },
        public_id: String, // if using Cloudinary
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Event || mongoose.model("Event", eventSchema);