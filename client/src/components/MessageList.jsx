import { useEffect, useRef } from "react";

function MessageList({ messages, currentUserId }) {
  const bottomRef = useRef(null);

  // auto-scroll to the newest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="bg-white h-[500px] overflow-y-auto p-4 rounded shadow">
      {messages.map((msg, index) => {
        if (msg.system) {
          return (
            <div
              key={`system-${index}`}
              className="mb-3 text-center text-xs text-gray-500 italic"
            >
              {msg.message}
            </div>
          );
        }

        const isMine = msg.sender === currentUserId;

        return (
          <div
            key={msg._id || index}
            className={`mb-3 p-2 rounded w-fit max-w-[80%] ${
              isMine ? "bg-black text-white ml-auto" : "bg-gray-200"
            }`}
          >
            <div className="font-bold text-sm">{msg.senderName}</div>

            <div className="break-words">{msg.message}</div>

            {msg.createdAt && (
              <div className="text-[10px] opacity-60 mt-1 text-right">
                {new Date(msg.createdAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            )}
          </div>
        );
      })}

      <div ref={bottomRef}></div>
    </div>
  );
}

export default MessageList;
