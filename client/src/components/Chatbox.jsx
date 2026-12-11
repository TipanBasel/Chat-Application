import { useState } from "react";

function Chatbox({ onSend, disabled }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    onSend(message.trim());

    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mt-4">
      <input
        type="text"
        placeholder={disabled ? "Connecting..." : "Type message..."}
        value={message}
        maxLength={1000}
        disabled={disabled}
        onChange={(e) => setMessage(e.target.value)}
        className="flex-1 border p-3 rounded bg-white disabled:bg-gray-100"
      />

      <button
        type="submit"
        disabled={disabled || !message.trim()}
        className="bg-black text-white px-6 rounded disabled:opacity-50"
      >
        Send
      </button>
    </form>
  );
}

export default Chatbox;
