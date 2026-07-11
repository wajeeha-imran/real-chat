import React, { useState } from "react";
import { register } from "../services/api";
import socket from "../services/socket";
export default function Register({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await register({
        username,
        password,
      });

      

      alert("Registration successful! Please login.");
      onLogin();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="register">
      <h2>Register</h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account?
        <button onClick={onLogin}> Login</button>
      </p>
    </div>
  );
}