const mongoose = require("mongoose");

const tutorialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      trim: true
    },

    youtubeUrl: {
      type: String,
      required: true
    },

    type: {
      type: String,
      enum: ["video", "playlist"],
      default: "video"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Tutorial", tutorialSchema);
