const User = require("../models/User");

const safeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone || null,
  profileImage: user.profileImage || null,
  location: user.location || null,
  role: user.role || ["user"],
  savedProperties: user.savedProperties || []
});

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('savedProperties');
    if (!user) return res.status(404).json({ error: "User not found." });
    return res.json({ user: safeUser(user) });
  } catch (error) {
    console.error("Get profile error:", error);
    return res.status(500).json({ error: "Unable to fetch user." });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const allowedUpdates = ['name', 'phone', 'profileImage'];
    const updates = {};
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true });
    if (!user) return res.status(404).json({ error: "User not found." });
    return res.json({ user: safeUser(user) });
  } catch (error) {
    return res.status(500).json({ error: "Unable to update profile." });
  }
};

exports.saveLocation = async (req, res) => {
  try {
    const { lat, lng, address } = req.body;

    if (lat == null || lng == null || !address) {
      return res.status(400).json({ error: "Latitude, longitude and address are required." });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { location: { lat, lng, name: address } },
      { new: true }
    );

    if (!user) return res.status(404).json({ error: "User not found." });
    return res.json({ user: safeUser(user) });
  } catch (error) {
    console.error("Save location error:", error);
    return res.status(500).json({ error: "Unable to save location." });
  }
};

exports.addFavorite = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $addToSet: { savedProperties: req.params.propertyId } },
      { new: true }
    );
    return res.json({ savedProperties: user.savedProperties });
  } catch (error) {
    return res.status(500).json({ error: "Unable to add favorite." });
  }
};

exports.removeFavorite = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $pull: { savedProperties: req.params.propertyId } },
      { new: true }
    );
    return res.json({ savedProperties: user.savedProperties });
  } catch (error) {
    return res.status(500).json({ error: "Unable to remove favorite." });
  }
};