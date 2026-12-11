const jwt = require("jsonwebtoken");

const User = require("../models/User");

// AUTHENTICATION: verify JWT and attach the user to the request
const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "No token, authorization denied",
    });
  }

  try {
    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "Not authorized, user no longer exists",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Not authorized, token failed",
    });
  }
};

// AUTHORIZATION: only allow users with one of the given roles
const authorizeRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({
      message: "Forbidden: insufficient permissions",
    });
  }

  next();
};

// AUTHORIZATION: allow the account owner or an admin
const authorizeSelfOrAdmin = (req, res, next) => {
  const isOwner = req.user._id.toString() === req.params.id;

  if (!isOwner && req.user.role !== "admin") {
    return res.status(403).json({
      message: "Forbidden: you can only modify your own account",
    });
  }

  next();
};

module.exports = { protect, authorizeRoles, authorizeSelfOrAdmin };
