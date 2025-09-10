import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// ✅ Strict type for BASE_URL
const BASE_URL: string =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"; // ✅ note the /api

// ==============================
// API Service
// ==============================
export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    credentials: "include",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),

  tagTypes: ["User", "Product", "Cart", "Wishlist"],
  endpoints: (builder) => ({
    // ------------------------------
    // Auth: Login (cookie-based)
    // ------------------------------
    login: builder.mutation<
      { message: string; user: { id: string; name: string; email: string } }, // Response type
      { email: string; password: string } // Request body type
    >({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["User"],
    }),

    // ------------------------------
    // Auth: Register
    // ------------------------------
    register: builder.mutation<
      { message: string; user: { id: string; name: string; email: string } },
      { name: string; email: string; password: string }
    >({
      query: (userData) => ({
        url: "/auth/register",
        method: "POST",
        body: userData,
      }),
      invalidatesTags: ["User"],
    }),

    // ------------------------------
    // Auth: Forgot Password
    // ------------------------------
    forgotPassword: builder.mutation<
      { message: string }, // Response
      { email: string } // Request body
    >({
      query: (data) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: data,
      }),
    }),

    // ------------------------------
    // Auth: Reset Password
    // ------------------------------
    resetPassword: builder.mutation<
      { message: string },
      { token: string; newPassword: string }
    >({
      query: (data) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: data,
      }),
    }),

    // ------------------------------
    // Auth: Get Current User (cookie-based)
    // ------------------------------
    getUser: builder.query<{ id: string; name: string; email: string }, void>({
      query: () => "/auth/me", // ✅ fixed (was /auth/user)
      providesTags: ["User"],
    }),

    // ------------------------------
    // Auth: Logout
    // ------------------------------
    logout: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

// ✅ Auto-generated hooks
export const {
  useLoginMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useGetUserQuery,
  useLogoutMutation,
} = api;
