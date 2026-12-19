const express = require("express");
const router = express.Router();

const {
    createJob,
    getJobs,
    getMyJobs,
    getJobById,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

const { protect } = require("../middleware/authMiddleware");

// Public route
router.get("/", getJobs);

// Protected farmer route - must come before /:id
router.get("/my", protect, getMyJobs);

router.get("/:id", getJobById);

// Protected routes
router.post("/", protect, createJob);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

module.exports = router;