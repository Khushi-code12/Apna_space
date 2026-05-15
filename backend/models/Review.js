const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  propertyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  },

  ratings: {
    room: Number,
    food: Number,
    wifi: Number,
    cleanliness: Number,
    safety: Number,
    value: Number
  },

  comment: String,

  verified: Boolean
}, { timestamps: true });

module.exports = mongoose.model("Review", reviewSchema);