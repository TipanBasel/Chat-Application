import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { io } from "socket.io-client";

import { useRef } from "react";

import API from "../api/axios";

const socket = io("http://localhost:5000");

function Chat() {
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const [messages, setMessages] = useState([]);

  const [message, setMessage] = useState("");

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalChats: 0,
  });

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // REDIRECT IF NOT LOGGED IN
  useEffect(() => {
    if (!userInfo) {
      navigate("/");
    }
  }, []);

  // FETCH OLD MESSAGES
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await API.get("/chat/messages", {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        });

        setMessages(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchMessages();
  }, []);

  // FETCH STATS
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/chat/stats", {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        });

        setStats(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchStats();
  }, []);

  // SOCKET CONNECTION
  useEffect(() => {
    socket.emit("join", userInfo.name);

    // RECEIVE MESSAGE
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);

      setStats((prev) => ({
        ...prev,
        totalChats: prev.totalChats + 1,
      }));
    });

    // USER JOINED
    socket.on("user_joined", (data) => {
      setMessages((prev) => [
        ...prev,
        {
          senderName: "System",
          message: data.message,
        },
      ]);
    });

    // USER LEFT
    socket.on("user_left", (data) => {
      setMessages((prev) => [
        ...prev,
        {
          senderName: "System",
          message: data.message,
        },
      ]);
    });

    return () => {
      socket.off("receive_message");
      socket.off("user_joined");
      socket.off("user_left");
    };
  }, []);

  // SEND MESSAGE
  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("send_message", {
      senderId: userInfo._id,
      senderName: userInfo.name,
      message,
    });

    setMessage("");
  };

  // LOGOUT
  const logoutHandler = () => {
    localStorage.removeItem("userInfo");

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* TOP BAR */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Global Chat Room</h1>

        <button
          onClick={logoutHandler}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* STATS */}
      <div className="flex gap-4 mb-4">
        <div className="bg-white p-4 rounded shadow">
          Total Users: {stats.totalUsers}
        </div>

        <div className="bg-white p-4 rounded shadow">
          Total Chats: {stats.totalChats}
        </div>
      </div>

      {/* MESSAGES */}
      <div className="bg-white h-[500px] overflow-y-auto p-4 rounded shadow">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-3 p-2 rounded w-fit max-w-[80%]
  ${
    msg.senderName === userInfo.name
      ? "bg-black text-white ml-auto"
      : "bg-gray-200"
  }`}
          >
            <div className="font-bold text-sm">{msg.senderName}</div>

            <div>{msg.message}</div>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="flex gap-2 mt-4">
        <input
          type="text"
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          className="flex-1 border p-3 rounded"
        />
        <div ref={bottomRef}></div>

        <button
          onClick={sendMessage}
          className="bg-black text-white px-6 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;
