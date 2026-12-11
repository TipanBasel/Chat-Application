const express = require("express");

const {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const {
  protect,
  authorizeSelfOrAdmin,
} = require("../middleware/authMiddleware");

const router = express.Router();

// any authenticated user can read users
router.get("/", protect, getUsers);

router.get("/:id", protect, getUserById);

// only the account owner or an admin can modify / delete
router.put("/:id", protect, authorizeSelfOrAdmin, updateUser);

router.delete("/:id", protect, authorizeSelfOrAdmin, deleteUser);

module.exports = router;
