import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { createComment, getThreadDetail } from '../utils/api';
import { applyVote } from './voteHelpers';
import { sendCommentVote, sendThreadVote } from './voteSlice';

export const fetchThreadDetail = createAsyncThunk('threadDetail/fetch', (id) => getThreadDetail(id));

export const addComment = createAsyncThunk('threadDetail/addComment', (data) => createComment(data));

const updateThreadVote = (state, { threadId, userId }, vote) => {
  if (state.thread?.id === threadId) applyVote(state.thread, userId, vote);
};

const updateCommentVote = (state, { commentId, userId }, vote) => {
  const comment = state.thread?.comments.find((item) => item.id === commentId);
  if (comment) applyVote(comment, userId, vote);
};

const threadDetailSlice = createSlice({
  name: 'threadDetail',
  initialState: {
    activeId: null,
    thread: null,
    status: 'idle',
    error: null,
    isCommenting: false,
    commentError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchThreadDetail.pending, (state, action) => {
        // Kosongkan data lama kalau pengguna membuka thread yang berbeda.
        if (state.activeId !== action.meta.arg) state.thread = null;
        state.activeId = action.meta.arg;
        state.status = 'loading';
        state.error = null;
        state.commentError = null;
      })
      .addCase(fetchThreadDetail.fulfilled, (state, action) => {
        if (state.activeId !== action.meta.arg) return;
        state.status = 'success';
        state.thread = action.payload;
      })
      .addCase(fetchThreadDetail.rejected, (state, action) => {
        if (state.activeId !== action.meta.arg) return;
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addComment.pending, (state) => {
        state.isCommenting = true;
        state.commentError = null;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.isCommenting = false;
        if (state.thread?.id === action.meta.arg.threadId) {
          state.thread.comments.unshift(action.payload);
        }
      })
      .addCase(addComment.rejected, (state, action) => {
        state.isCommenting = false;
        state.commentError = action.error.message;
      })
      .addCase(sendThreadVote.pending, (state, { meta }) => {
        updateThreadVote(state, meta.arg, meta.arg.vote);
      })
      .addCase(sendThreadVote.rejected, (state, { meta }) => {
        updateThreadVote(state, meta.arg, meta.arg.previousVote);
      })
      .addCase(sendCommentVote.pending, (state, { meta }) => {
        updateCommentVote(state, meta.arg, meta.arg.vote);
      })
      .addCase(sendCommentVote.rejected, (state, { meta }) => {
        updateCommentVote(state, meta.arg, meta.arg.previousVote);
      });
  },
});

export default threadDetailSlice.reducer;
