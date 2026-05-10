import mongoose from "mongoose";

const slotGroupSchema = new mongoose.Schema(
  {
    date: {
      type: String,
      required: true,
      match: [/^\d{4}-\d{2}-\d{2}$/, "Date must use YYYY-MM-DD format"]
    },
    slots: {
      type: [String],
      required: true,
      validate: {
        validator: (slots) => Array.isArray(slots) && slots.length > 0,
        message: "Each date must include at least one time slot"
      }
    }
  },
  { _id: false }
);

const expertSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Expert name is required"],
      trim: true,
      maxlength: [80, "Expert name cannot exceed 80 characters"]
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      index: true
    },
    experience: {
      type: Number,
      required: [true, "Experience is required"],
      min: [0, "Experience cannot be negative"]
    },
    rating: {
      type: Number,
      required: [true, "Rating is required"],
      min: [0, "Rating cannot be less than 0"],
      max: [5, "Rating cannot exceed 5"]
    },
    bio: {
      type: String,
      required: [true, "Bio is required"],
      trim: true,
      maxlength: [1200, "Bio cannot exceed 1200 characters"]
    },
    availableSlots: {
      type: [slotGroupSchema],
      default: []
    }
  },
  { timestamps: true }
);

expertSchema.index({ name: "text", category: 1 });

const Expert = mongoose.model("Expert", expertSchema);

export default Expert;
