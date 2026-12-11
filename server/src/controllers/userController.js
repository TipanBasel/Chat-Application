const bcrypt = require("bcryptjs");

const User = require("../models/User");


// GET ALL USERS
const getUsers = async (req, res) => {
  try {

    const users = await User.find().select("-password");

    res.status(200).json(users);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// GET SINGLE USER
const getUserById = async (req, res) => {
  try {

    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// UPDATE USER
const updateUser = async (req, res) => {
  try {

    const { name, email, password, role } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (email && email !== user.email) {
      const emailTaken = await User.findOne({ email });

      if (emailTaken) {
        return res.status(400).json({
          message: "Email already in use",
        });
      }
    }

    user.name = name || user.name;
    user.email = email || user.email;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    // only admins may change roles
    if (role) {
      if (req.user.role !== "admin") {
        return res.status(403).json({
          message: "Forbidden: only admins can change roles",
        });
      }
      user.role = role;
    }

    const updatedUser = await user.save();

    res.status(200).json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// DELETE USER
const deleteUser = async (req, res) => {
  try {

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    await user.deleteOne();

    res.status(200).json({
      message: "User deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};