

import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";


import api from "../api/axios";

import { User } from "../types";

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

function loadStoredAuth() {
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");

  const userStr = localStorage.getItem("user") || sessionStorage.getItem("user");
  return {
    token,
    user: userStr ? (JSON.parse(userStr) as User) : null
  };
}

const stored = loadStoredAuth();

const initialState: AuthState = {
  user: stored.user,
  token: stored.token,
  loading: false,
  error: null
};

export const login = createAsyncThunk(
  "auth/login",

  async (payload: { email: string; password: string; rememberMe: boolean }, { rejectWithValue }) => {

    try {
      const res = await api.post("/login", payload);
      return { ...res.data, rememberMe: payload.rememberMe };
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (
    payload: { fullName: string; email: string; password: string; confirmPassword: string; role: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await api.post("/register", payload);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Registration failed");
    }
  }
);



const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;

        const storage = action.payload.rememberMe ? localStorage : sessionStorage;
        storage.setItem("token", action.payload.token);
        storage.setItem("user", JSON.stringify(action.payload.user));
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
