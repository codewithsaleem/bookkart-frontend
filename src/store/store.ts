import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query/react";
import storage from "redux-persist/lib/storage";
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PURGE,
  PERSIST,
  REGISTER,
} from "redux-persist";
import userReducer from "./slice/userSlice";
import { api } from "./api";

// ==============================
// Persist Configuration for user
// ==============================
const userPersistConfig = {
  key: "user",
  storage,
  whitelist: ["user", "isEmailVerified", "isLoggedIn"], // only persist these keys
};

// Wrap userReducer with persist config
const persistedUserReducer = persistReducer(userPersistConfig, userReducer);

// ==============================
// Store
// ==============================
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer, // RTK Query API reducer
    user: persistedUserReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(api.middleware),
});

// ==============================
// Listeners & Persistor
// ==============================
setupListeners(store.dispatch);
export const persistor = persistStore(store);

// ==============================
// Types
// ==============================
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
