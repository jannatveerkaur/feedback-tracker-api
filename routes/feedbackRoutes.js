const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
  createFeedback,
  getFeedbacks,
  getSingleFeedback,
  updateFeedback,
  deleteFeedback
} = require("../controllers/feedbackController");

const router = express.Router();

router.post("/", protect, createFeedback);

router.get("/", protect, getFeedbacks);

router.get("/:id", protect, getSingleFeedback);

router.put("/:id", protect, updateFeedback);

router.delete("/:id", protect, deleteFeedback);

module.exports = router;