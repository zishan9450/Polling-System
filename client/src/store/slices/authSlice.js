import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  role: null,
  name: '',
  isAuthenticated: false,
  socketId: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setRole: (state, action) => {
      state.role = action.payload.role;
      state.name = action.payload.name;
      state.isAuthenticated = true;
    },
    setSocketId: (state, action) => {
      state.socketId = action.payload;
    },
    logout: (state) => {
      state.role = null;
      state.name = '';
      state.isAuthenticated = false;
      state.socketId = null;
    },
  },
});

export const { setRole, setSocketId, logout } = authSlice.actions;
export default authSlice.reducer;
