import React, { useState } from "react";
import { useSelector } from "react-redux";
import socket from "../services/socket";

export default function ChatWindow() {
  const [message, setMessage] = useState("");

  const { userId } = useSelector((state) => state.auth);
  const selectedUser = useSelector((state) => state.selectedUser.user);

  const sendMessage = () => {
    if (!message.trim()) return;

    // Private Chat
    if (selectedUser) {
      socket.emit("privateMessage", {
        senderId: userId,
        receiverId: selectedUser.id,
        content: message.trim(),
      });
    }

    // Group Chat
    else {
      socket.emit("groupMessage", {
        senderId: userId,
        group: "general",
        content: message.trim(),
      });
    }

    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="chat-window">
      <input
        type="text"
        placeholder={
          selectedUser
            ? `Message ${selectedUser.username}...`
            : "Message everyone..."
        }
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button
        onClick={sendMessage}
        disabled={!message.trim()}
      >
        Send
      </button>
    </div>
  );
}