require("dotenv").config();

const http = require("http");

const { Server } = require("socket.io");

const app = require("./app");

const connectDB = require("./config/db");

const Message = require("./models/Message");

connectDB();

const server = http.createServer(app);

// SOCKET.IO
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// SOCKET EVENTS
io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  // USER JOIN
  socket.on("join", (username) => {
    socket.broadcast.emit("user_joined", {
      message: `${username} joined the chat`,
    });
  });

  // SEND MESSAGE
  socket.on("send_message", async (data) => {
    try {
      // save to database
      const newMessage = await Message.create({
        sender: data.senderId,
        senderName: data.senderName,
        message: data.message,
      });

      // emit to everyone
      io.emit("receive_message", newMessage);
    } catch (error) {
      console.log(error.message);
    }
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    console.log("User Disconnected");

    socket.broadcast.emit("user_left", {
      message: "A user left the chat",
    });
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
