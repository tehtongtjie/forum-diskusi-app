import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  getAccessToken,
  getOwnProfile,
  login,
  putAccessToken,
  register,
  removeAccessToken,
} from '../utils/api';

// Dijalankan sekali saat aplikasi dibuka, untuk mengecek apakah pengguna masih login.
export const checkAuth = createAsyncThunk('auth/check', async () => {
  if (!getAccessToken()) return null;

  try {
    return await getOwnProfile();
  } catch (error) {
    // TypeError berarti koneksi bermasalah, jadi token tidak perlu dihapus.
    if (!(error instanceof TypeError)) removeAccessToken();
    return null;
  }
});

export const registerUser = createAsyncThunk('auth/register', (data) => register(data));

export const loginUser = createAsyncThunk('auth/login', async (data) => {
  const token = await login(data);
  putAccessToken(token);

  return getOwnProfile();
});

export const logoutUser = createAsyncThunk('auth/logout', () => removeAccessToken());

const startSubmit = (state) => {
  state.isSubmitting = true;
  state.error = null;
};

const failSubmit = (state, action) => {
  state.isSubmitting = false;
  state.error = action.error.message;
};

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isChecking: true,
    isSubmitting: false,
    error: null,
  },
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isChecking = false;
      })
      .addCase(registerUser.pending, startSubmit)
      .addCase(registerUser.rejected, failSubmit)
      .addCase(registerUser.fulfilled, (state) => {
        state.isSubmitting = false;
      })
      .addCase(loginUser.pending, startSubmit)
      .addCase(loginUser.rejected, failSubmit)
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.user = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
