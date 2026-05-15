const router = require("express").Router();
const Review = require("../models/Review");
const Booking = require("../models/Booking");
const Property = require("../models/Property");
const authMiddleware = require("../middleware/authMiddleware");

// ADD REVIEW (ONLY IF VISITED)
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findOne({
      userId: req.user.id,
      propertyId: req.body.propertyId,
      status: "visited"
    });

    if (!booking) {
      return res.status(403).json({ error: "Only visited users can review" });
    }

    const review = await Review.create({
      ...req.body,
      userId: req.user.id,
      verified: true
    });

    // UPDATE RATING
    const reviews = await Review.find({ propertyId: req.body.propertyId });

    let total = 0;

    reviews.forEach(r => {
      const avg = Object.values(r.ratings).reduce((a,b)=>a+b, 0) / 6;
      total += avg;
    });

    const avgRating = reviews.length > 0 ? total / reviews.length : 0;

    await Property.findByIdAndUpdate(req.body.propertyId, {
      avgRating,
      totalReviews: reviews.length
    });

    res.json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;