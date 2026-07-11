import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    messages: [],   // all chat messages
    users: [],      // online/offline users
  },
  reducers: {
    addMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    setUsers: (state, action) => {
      state.users = action.payload;
    },
    updateUserStatus: (state, action) => {
      const { userId, online } = action.payload;
      const existing = state.users.find(u => u.userId === userId);
      if (existing) {
        existing.online = online;
      } else {
        state.users.push({ userId, online });
      }
    },
  },
});

export const { addMessage, setMessages, setUsers, updateUserStatus } = chatSlice.actions;
export default chatSlice.reducer;
