const router = require("express").Router();
const authMiddleware = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");

router.get("/me", authMiddleware, userController.getProfile);
router.put("/profile", authMiddleware, userController.updateProfile);
router.post("/location", authMiddleware, userController.saveLocation);

router.post("/favorites/:propertyId", authMiddleware, userController.addFavorite);
router.delete("/favorites/:propertyId", authMiddleware, userController.removeFavorite);

module.exports = router;
