import { useDispatch, useSelector } from "react-redux";
import { clearAuth } from "../redux/authSlice";
import socket from "../services/socket";

export default function Logout() {
  const dispatch = useDispatch();

  const { userId } = useSelector((state) => state.auth);

  const handleLogout = () => {
  socket.emit("logout", userId);

  socket.disconnect();

  dispatch(clearAuth());
};
  return (
    <button className="logout-btn" onClick={handleLogout}>
      🚪 Logout
    </button>
  );
}