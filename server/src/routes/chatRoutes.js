const express = require("express");

const {
  getMessages,
  getChatStats,
} = require("../controllers/chatController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/messages", protect, getMessages);

router.get("/stats", protect, getChatStats);

module.exports = router;