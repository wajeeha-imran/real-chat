import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import socket from "../services/socket";
import { getMessages } from "../services/api";

export default function MessageList() {
  const [messages, setMessages] = useState([]);

  const { userId } = useSelector((state) => state.auth);
  const selectedUser = useSelector((state) => state.selectedUser.user);

  const bottomRef = useRef(null);

  // Load all messages from database
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const data = await getMessages();
        setMessages(data);
      } catch (err) {
        console.error(err);
      }
    };

    loadMessages();
  }, []);

  // Listen for group messages
  useEffect(() => {
    const handleGroup = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };

    socket.on("groupMessage", handleGroup);

    return () => socket.off("groupMessage", handleGroup);
  }, []);

  // Listen for private messages
  useEffect(() => {
    const handlePrivate = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };

    socket.on("privateMessage", handlePrivate);

    return () => socket.off("privateMessage", handlePrivate);
  }, []);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // Filter messages
  const visibleMessages = selectedUser
    ? messages.filter(
        (msg) =>
          (msg.senderId === userId &&
            msg.receiverId === selectedUser.id) ||
          (msg.senderId === selectedUser.id &&
            msg.receiverId === userId)
      )
    : messages.filter((msg) => msg.group === "general");

  return (
    <div className="message-list">
      {visibleMessages.length === 0 ? (
        <div className="empty-chat">
          No messages yet 👋
        </div>
      ) : (
        visibleMessages.map((msg) => (
          <div
            key={msg.id}
            className={
              msg.senderId === userId
                ? "message-row own"
                : "message-row"
            }
          >
            <div
              className={
                msg.senderId === userId
                  ? "message own-message"
                  : "message other-message"
              }
            >
              <div className="sender">
                User {msg.senderId}
              </div>

              <div className="content">
                {msg.content}
              </div>

              <div className="time">
                {msg.createdAt
                  ? new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""}
              </div>
            </div>
          </div>
        ))
      )}

      <div ref={bottomRef}></div>
    </div>
  );
}