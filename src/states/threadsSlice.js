import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { createThread, getAllThreads, getAllUsers } from '../utils/api';
import { applyVote } from './voteHelpers';
import { sendThreadVote } from './voteSlice';

export const fetchThreads = createAsyncThunk('threads/fetch', async () => {
  const [threads, users] = await Promise.all([getAllThreads(), getAllUsers()]);

  return threads.map((thread) => ({
    ...thread,
    owner: users.find((user) => user.id === thread.ownerId) ?? null,
  }));
});

export const addThread = createAsyncThunk('threads/add', (data) => createThread(data));

const updateVote = (state, { threadId, userId }, vote) => {
  const thread = state.items.find((item) => item.id === threadId);
  if (thread) applyVote(thread, userId, vote);
};

const threadsSlice = createSlice({
  name: 'threads',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    isCreating: false,
    createError: null,
    selectedCategory: '',
  },
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    clearCreateError: (state) => {
      state.createError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchThreads.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchThreads.fulfilled, (state, action) => {
        state.status = 'success';
        state.items = action.payload;
      })
      .addCase(fetchThreads.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addThread.pending, (state) => {
        state.isCreating = true;
        state.createError = null;
      })
      .addCase(addThread.fulfilled, (state) => {
        state.isCreating = false;
      })
      .addCase(addThread.rejected, (state, action) => {
        state.isCreating = false;
        state.createError = action.error.message;
      })
      .addCase(sendThreadVote.pending, (state, { meta }) => {
        updateVote(state, meta.arg, meta.arg.vote);
      })
      .addCase(sendThreadVote.rejected, (state, { meta }) => {
        updateVote(state, meta.arg, meta.arg.previousVote);
      });
  },
});

export const { clearCreateError, setCategory } = threadsSlice.actions;
export default threadsSlice.reducer;
