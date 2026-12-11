import { useCallback, useEffect, useRef, useState } from "react";

import { useNavigate } from "react-router-dom";

import { io } from "socket.io-client";

import API from "../api/axios";

import StatsCard from "../components/StatsCard";
import MessageList from "../components/MessageList";
import Chatbox from "../components/Chatbox";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

function Chat() {
  const navigate = useNavigate();

  const [userInfo] = useState(() =>
    JSON.parse(localStorage.getItem("userInfo"))
  );

  const [messages, setMessages] = useState([]);

  const [connected, setConnected] = useState(false);

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalChats: 0,
  });

  const socketRef = useRef(null);

  const logoutHandler = useCallback(() => {
    localStorage.removeItem("userInfo");

    navigate("/");
  }, [navigate]);

  // REDIRECT IF NOT LOGGED IN
  useEffect(() => {
    if (!userInfo) {
      navigate("/");
    }
  }, [userInfo, navigate]);

  // FETCH OLD MESSAGES + STATS
  useEffect(() => {
    if (!userInfo) return;

    const headers = { Authorization: `Bearer ${userInfo.token}` };

    const fetchInitialData = async () => {
      try {
        const [messagesRes, statsRes] = await Promise.all([
          API.get("/chat/messages", { headers }),
          API.get("/chat/stats", { headers }),
        ]);

        setMessages(messagesRes.data);

        setStats(statsRes.data);
      } catch (error) {
        if (error.response?.status === 401) {
          logoutHandler();
        }
        console.log(error);
      }
    };

    fetchInitialData();
  }, [userInfo, logoutHandler]);

  // SOCKET CONNECTION (authenticated with the JWT)
  useEffect(() => {
    if (!userInfo) return;

    const socket = io(SOCKET_URL, {
      auth: { token: userInfo.token },
    });

    socketRef.current = socket;

    socket.on("connect", () => setConnected(true));

    socket.on("disconnect", () => setConnected(false));

    socket.on("connect_error", (error) => {
      console.log(error.message);

      if (error.message.startsWith("Authentication error")) {
        logoutHandler();
      }
    });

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
        { system: true, message: data.message },
      ]);
    });

    // USER LEFT
    socket.on("user_left", (data) => {
      setMessages((prev) => [
        ...prev,
        { system: true, message: data.message },
      ]);
    });

    return () => {
      socket.disconnect();
    };
  }, [userInfo, logoutHandler]);

  // SEND MESSAGE (sender identity is taken from the token on the server)
  const sendMessage = (message) => {
    socketRef.current?.emit("send_message", { message });
  };

  if (!userInfo) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* TOP BAR */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold">Global Chat Room</h1>

          <p className="text-sm text-gray-500">
            Logged in as {userInfo.name}{" "}
            <span className={connected ? "text-green-600" : "text-red-500"}>
              ● {connected ? "online" : "offline"}
            </span>
          </p>
        </div>

        <button
          onClick={logoutHandler}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* STATS */}
      <div className="flex gap-4 mb-4">
        <StatsCard label="Total Users" value={stats.totalUsers} />

        <StatsCard label="Total Chats" value={stats.totalChats} />
      </div>

      {/* MESSAGES */}
      <MessageList messages={messages} currentUserId={userInfo._id} />

      {/* INPUT */}
      <Chatbox onSend={sendMessage} disabled={!connected} />
    </div>
  );
}

export default Chat;
