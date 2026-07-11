import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setAuth } from "../redux/authSlice";
import { login } from "../services/api";
import socket from "../services/socket";

export default function Login({ onRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const result = await login({
        username,
        password,
      });

      dispatch(
        setAuth({
          token: result.token,
          userId: Number(result.userId),
          username: result.username || username,
        })
      );

      socket.connect();

socket.emit("join", result.userId);

      


      alert("Login successful!");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-form">
        <h2>🔑 Login</h2>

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

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account?{" "}
        <button type="button" onClick={onRegister}>
          Register
        </button>
      </p>
    </div>
  );
}