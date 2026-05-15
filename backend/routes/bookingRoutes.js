const router = require("express").Router();
const Booking = require("../models/Booking");
const authMiddleware = require("../middleware/authMiddleware");

// BOOK SLOT
router.post("/book", authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.create({
      userId: req.user.id,
      propertyId: req.body.propertyId,
      date: req.body.date,
      timeSlot: req.body.timeSlot
    });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET USER BOOKINGS
router.get("/user", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).populate("propertyId", "title location images price");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET BOOKINGS FOR PROPERTY (OWNER ONLY)
router.get("/:propertyId", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({
      propertyId: req.params.propertyId
    }).populate("userId", "name email phone profileImage");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE STATUS (OWNER)
router.put("/status/:id", authMiddleware, async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;