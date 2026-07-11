import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
    userId: null,
    username: null,
  },
  reducers: {
    setAuth: (state, action) => {
      const { token, userId, username } = action.payload;
      state.token = token;
      state.userId = userId;
      state.username = username;
    },
    clearAuth: (state) => {
      state.token = null;
      state.userId = null;
      state.username = null;
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;
