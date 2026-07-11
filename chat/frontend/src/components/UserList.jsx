import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import socket from "../services/socket";
import { getUsers } from "../services/api";
import { setSelectedUser } from "../redux/selectedUserSlice";

export default function UserList() {
  const [users, setUsers] = useState([]);

  const dispatch = useDispatch();

  const { userId } = useSelector((state) => state.auth);
  const selectedUser = useSelector((state) => state.selectedUser.user);

  // Load users
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await getUsers();

        // Don't show yourself in the list
        setUsers(data.filter((user) => user.id !== userId));
      } catch (err) {
        console.error(err);
      }
    };

    loadUsers();
  }, [userId]);

  // Listen for online/offline updates
  useEffect(() => {
    socket.on("status", ({ userId, online }) => {
      setUsers((prev) =>
        prev.map((user) =>
          user.id === userId
            ? { ...user, online }
            : user
        )
      );
    });

    return () => socket.off("status");
  }, []);

  return (
    <div className="user-list">
      <h3>Users</h3>

      {users.map((user) => (
        <div
          key={user.id}
          className={
            selectedUser?.id === user.id
              ? "user-card active-user"
              : "user-card"
          }
          onClick={() => dispatch(setSelectedUser(user))}
        >
          <div className="avatar">
            {user.username.charAt(0).toUpperCase()}
          </div>

          <div className="user-info">
            <div className="user-name">
              {user.username}
            </div>

            <div
              className={
                user.online
                  ? "status online"
                  : "status offline"
              }
            >
              {user.online ? "🟢 Online" : "🔴 Offline"}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}