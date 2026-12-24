import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getLeaderboards } from '../utils/api';

export const fetchLeaderboard = createAsyncThunk('leaderboard/fetch', () => getLeaderboards());

const leaderboardSlice = createSlice({
  name: 'leaderboard',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeaderboard.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchLeaderboard.fulfilled, (state, action) => {
        state.status = 'success';
        state.items = action.payload;
      })
      .addCase(fetchLeaderboard.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default leaderboardSlice.reducer;
