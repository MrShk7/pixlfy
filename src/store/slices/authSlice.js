import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authAPI } from "../../services/api";
import { handleApiError } from "../../config/env";

// Async thunks
export const sendOTP = createAsyncThunk(
  "auth/sendOTP",
  async (email, { rejectWithValue }) => {
    try {
      const response = await authAPI.sendOTP(email);
      return response.data?.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      return rejectWithValue(errorMessage);
    }
  }
);

export const verifyOTP = createAsyncThunk(
  "auth/verifyOTP",
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      const response = await authAPI.verifyOTP(email, otp);
      return response.data?.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      return rejectWithValue(errorMessage);
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  "auth/updateUserProfile",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await authAPI.updateUser(userData);
      return response.data?.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      return rejectWithValue(errorMessage);
    }
  }
);

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  try {
    await authAPI.logout();
    return null;
  } catch (error) {
    // For logout, we don't want to show errors to user
    // Just log it and continue with local logout
    console.warn("Logout API failed, performing local logout:", error);
    return null;
  }
});

// Initial state
const initialState = {
  user: localStorage.getItem("userDetails")
    ? JSON.parse(localStorage.getItem("userDetails"))
    : null,
  token: localStorage.getItem("authToken") || null,
  isAuthenticated: !!localStorage.getItem("authToken"),
  isNewUser: !!localStorage.getItem("isNewUser"),
  isLoading: false,
  error: null,
  otpSent: false,
  otpVerified: false,
};

// Auth slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setOTPSent: (state, action) => {
      state.otpSent = action.payload;
    },
    setOTPVerified: (state, action) => {
      state.otpVerified = action.payload;
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    },
    completeOnboarding: (state, action) => {
      // Set user as authenticated after completing onboarding
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.isNewUser = false; // User is no longer new after completing onboarding
      localStorage.setItem("authToken", action.payload.token);
      localStorage.setItem("userDetails", JSON.stringify(action.payload.user));
      localStorage.removeItem("isNewUser"); // Clear the new user flag
    },
  },
  extraReducers: (builder) => {
    // Send OTP
    builder
      .addCase(sendOTP.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(sendOTP.fulfilled, (state) => {
        state.isLoading = false;
        state.otpSent = true;
      })
      .addCase(sendOTP.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Verify OTP
    builder
      .addCase(verifyOTP.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyOTP.fulfilled, (state, action) => {
        state.isLoading = false;
        state.otpVerified = true;
        console.log({
          action: action.payload,
        });
        if (action.payload.token) {
          // Check if user is new or existing
          const isNewUser = action.payload.isNewUser || action.payload.newUser;
          console.log({
            action: action.payload,
          });
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isNewUser = isNewUser;
          state.isAuthenticated = true;
          localStorage.setItem("authToken", action.payload.token);
          localStorage.setItem("isNewUser", isNewUser);
          localStorage.setItem(
            "userDetails",
            JSON.stringify(action.payload.user)
          );
        }
      })
      .addCase(verifyOTP.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Update User Profile
    builder
      .addCase(updateUserProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        localStorage.setItem("userDetails", JSON.stringify(action.payload));
        localStorage.removeItem("isNewUser");
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Logout
    builder.addCase(logoutUser.fulfilled, (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isNewUser = false;
      state.otpSent = false;
      state.otpVerified = false;
      localStorage.removeItem("authToken");
      localStorage.removeItem("userDetails");
      localStorage.removeItem("isNewUser");
    });
  },
});

export const {
  clearError,
  setOTPSent,
  setOTPVerified,
  updateUser,
  completeOnboarding,
} = authSlice.actions;

// Selectors
export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectToken = (state) => state.auth.token;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectIsNewUser = (state) => state.auth.isNewUser;
export const selectIsLoading = (state) => state.auth.isLoading;
export const selectError = (state) => state.auth.error;
export const selectOTPSent = (state) => state.auth.otpSent;
export const selectOTPVerified = (state) => state.auth.otpVerified;

export default authSlice.reducer;
