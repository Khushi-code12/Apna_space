const router = require("express").Router();
const Property = require("../models/Property");
const upload = require("../utils/upload");
const authMiddleware = require("../middleware/authMiddleware");
const { uploadToBlob } = require("../config/azureBlobStorage");

// ADD PROPERTY WITH IMAGE
router.post("/add", authMiddleware, upload.array("images", 5), async (req, res) => {
  try {
    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      const uploadPromises = req.files.map(file => uploadToBlob(file.buffer, file.originalname));
      imageUrls = await Promise.all(uploadPromises);
    }

    const coordinates = req.body['coordinates[lat]'] && req.body['coordinates[lng]']
      ? {
          lat: parseFloat(req.body['coordinates[lat]']),
          lng: parseFloat(req.body['coordinates[lng]'])
        }
      : undefined;

    let locationPoint = undefined;
    if (coordinates) {
      locationPoint = {
        type: 'Point',
        coordinates: [coordinates.lng, coordinates.lat] // [longitude, latitude]
      };
    }

    // Parse facilities string to array
    const facilities = req.body.facilities 
      ? (typeof req.body.facilities === 'string' 
          ? req.body.facilities.split(',').filter(f => f.trim())
          : req.body.facilities)
      : [];

    const propertyData = {
      title: req.body.title,
      location: req.body.location,
      landmarks: req.body.landmarks,
      type: req.body.type,
      price: req.body.price,
      electricity: req.body.electricity,
      foodCost: req.body.foodCost,
      seater: req.body.seater,
      description: req.body.description,
      coordinates,
      locationPoint,
      facilities,
      images: imageUrls,
      ownerId: req.user.id,
      verified: true
    };

    const property = await Property.create(propertyData);
    res.status(201).json(property);
  } catch (error) {
    console.error("Property creation error:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET ALL
router.get("/list", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const data = await Property.find().skip(skip).limit(limit).populate('ownerId', 'name email phone profileImage');
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET DETAILS
router.get("/details/:id", async (req, res) => {
  try {
    const data = await Property.findById(req.params.id).populate('ownerId', 'name email phone profileImage');
    if (!data) return res.status(404).json({ error: "Property not found" });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// SEARCH FILTER
router.get("/search", async (req, res) => {
  try {
    const { minPrice, maxPrice, category, gender, lat, lng, page, limit } = req.query;

    let query = {};

    // 🔹 FILTERS
    if (minPrice && maxPrice) {
      query.price = { $gte: Number(minPrice), $lte: Number(maxPrice) };
    } else if (minPrice) {
      query.price = { $gte: Number(minPrice) };
    } else if (maxPrice) {
      query.price = { $lte: Number(maxPrice) };
    }

    if (category) query.category = category;
    if (gender) query.genderPreference = gender;

    // 🔥 ADD DISTANCE LOGIC
    if (lat && lng) {
      query.locationPoint = {
        $near: {
          $geometry: {
             type: "Point",
             coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: 50000 // 50 km
        }
      };
    }

    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 12;
    const skip = (pageNum - 1) * limitNum;

    let properties = await Property.find(query).skip(skip).limit(limitNum);

    res.json(properties);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET OWNER PROPERTIES
router.get("/owner", authMiddleware, async (req, res) => {
  try {
    const data = await Property.find({
      ownerId: req.user.id
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE PROPERTY
router.put("/update/:id", authMiddleware, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ error: "Property not found" });

    if (property.ownerId.toString() !== req.user.id && !req.user.role?.includes("admin")) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const updated = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE PROPERTY
router.delete("/delete/:id", authMiddleware, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ error: "Property not found" });

    if (property.ownerId.toString() !== req.user.id && !req.user.role?.includes("admin")) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: "Property deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;