require("dotenv").config();

const http = require("http");

const jwt = require("jsonwebtoken");

const { Server } = require("socket.io");

const app = require("./app");

const connectDB = require("./config/db");

const Message = require("./models/Message");

const User = require("./models/User");

connectDB();

const server = http.createServer(app);

// SOCKET.IO
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  },
});

// SOCKET AUTHENTICATION: verify the JWT sent in the handshake
io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error("Authentication error: no token"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return next(new Error("Authentication error: user not found"));
    }

    socket.user = user;

    next();
  } catch (error) {
    next(new Error("Authentication error: invalid token"));
  }
});

// SOCKET EVENTS
io.on("connection", (socket) => {
  const { _id, name } = socket.user;

  console.log(`User connected: ${name} (${socket.id})`);

  // USER JOIN (identity comes from the verified token, not the client)
  socket.broadcast.emit("user_joined", {
    message: `${name} joined the chat`,
  });

  // SEND MESSAGE
  socket.on("send_message", async (data) => {
    try {
      const text = typeof data?.message === "string" ? data.message.trim() : "";

      if (!text || text.length > 1000) return;

      // save to database
      const newMessage = await Message.create({
        sender: _id,
        senderName: name,
        message: text,
      });

      // emit to everyone
      io.emit("receive_message", newMessage);
    } catch (error) {
      console.log(error.message);
    }
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    console.log(`User disconnected: ${name}`);

    socket.broadcast.emit("user_left", {
      message: `${name} left the chat`,
    });
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
