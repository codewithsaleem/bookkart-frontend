import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// ==============================
// User Interface
// ==============================
export interface IUser {
  id: string;
  name: string;
  email: string;
  role?: string;
  isEmailVerified?: boolean;
}

interface UserState {
  user: IUser | null;
  isEmailVerified: boolean;
  isLoginDialogOpen: boolean;
  isLoggedIn: boolean;
}

// ==============================
// Initial State
// ==============================
const initialState: UserState = {
  user: null,
  isEmailVerified: false,
  isLoginDialogOpen: false,
  isLoggedIn: false,
};

// ==============================
// Slice
// ==============================
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<IUser | null>) => {
      state.user = action.payload;
      state.isLoggedIn = !!action.payload; // true if user exists
    },
    setEmailVerified: (state, action: PayloadAction<boolean>) => {
      state.isEmailVerified = action.payload;
    },
    toggleLoginDialog: (state) => {
      state.isLoginDialogOpen = !state.isLoginDialogOpen;
    },
    authStatus: (state) => {
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      state.isEmailVerified = false;
    },
  },
});

// ==============================
// Exports
// ==============================
export const {
  setUser,
  setEmailVerified,
  toggleLoginDialog,
  authStatus,
  logout,
} = userSlice.actions;

export default userSlice.reducer;
