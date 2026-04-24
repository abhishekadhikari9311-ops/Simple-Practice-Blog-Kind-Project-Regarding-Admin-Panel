import mongoose from "mongoose";

const sportSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    batch: {
      type: String,
      required: true,
      unique: true,
    },

    content: {
      type: String,
      required: true,
    },

    summary: {
      type: String,
      maxlength: 300,
    },

    image: {
      type: String,
    },

    address: {
      type: String,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Sport = new mongoose.model("Sport", sportSchema);

export default Sport;
