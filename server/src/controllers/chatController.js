const Message = require("../models/Message");
const User = require("../models/User");


// GET ALL MESSAGES
const getMessages = async (req, res) => {
  try {

    const messages = await Message.find().sort({
      createdAt: 1,
    });

    res.status(200).json(messages);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// GET CHAT STATS
const getChatStats = async (req, res) => {
  try {

    const totalUsers = await User.countDocuments();

    const totalChats = await Message.countDocuments();

    res.status(200).json({
      totalUsers,
      totalChats,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getMessages,
  getChatStats,
};