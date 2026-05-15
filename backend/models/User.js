const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  phone: String,
  profileImage: String,
  savedProperties: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property'
  }],
  role: {
    type: [String],
    default: ["user"]
  },
  location: {
    lat: Number,
    lng: Number,
    name: String
  }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);