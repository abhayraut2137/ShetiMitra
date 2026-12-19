const express = require("express");
const router = express.Router();

const {
    applyForJob,
    getJobApplications,
    updateApplicationStatus,
    withdrawApplication,
    getMyApplications
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

// Labourer routes
router.get("/my", protect, getMyApplications);
router.post("/jobs/:jobId", protect, applyForJob);
router.put("/:id/withdraw", protect, withdrawApplication);

// Farmer routes
router.get("/jobs/:jobId", protect, getJobApplications);
router.put("/:id", protect, updateApplicationStatus);

module.exports = router;