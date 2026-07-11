import { createSlice } from "@reduxjs/toolkit";

const selectedUserSlice = createSlice({
  name: "selectedUser",

  initialState: {
    user: null,
  },

  reducers: {
    setSelectedUser: (state, action) => {
      state.user = action.payload;
    },

    clearSelectedUser: (state) => {
      state.user = null;
    },
  },
});

export const {
  setSelectedUser,
  clearSelectedUser,
} = selectedUserSlice.actions;

export default selectedUserSlice.reducer;