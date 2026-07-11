import React, { useState } from "react";
import { useSelector } from "react-redux";

import Login from "./components/Login";
import Register from "./components/Register";
import ChatWindow from "./components/ChatWindow";
import MessageList from "./components/MessageList";
import UserList from "./components/UserList";
import Logout from "./components/Logout";
export default function App() {
  const { userId } = useSelector((state) => state.auth);
  const selectedUser = useSelector((state) => state.selectedUser.user);

  const [showLogin, setShowLogin] = useState(true);

  if (!userId) {
    return showLogin ? (
      <Login onRegister={() => setShowLogin(false)} />
    ) : (
      <Register onLogin={() => setShowLogin(true)} />
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>💬 Chat App</h2>
        <UserList />
        <Logout />
      </aside>

      <main className="chat-area">
        <header className="chat-header">
          <h2>
            {selectedUser
              ? `👤 ${selectedUser.username}`
              : "💬 General Chat"}
          </h2>
        </header>

        <MessageList />

        <ChatWindow />
      </main>
    </div>
  );
}