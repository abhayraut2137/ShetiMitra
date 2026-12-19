const express = require("express");
const router = express.Router();

const { updateAvailability } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

// Labourer updates availability
router.put("/availability", protect, updateAvailability);

module.exports = router;