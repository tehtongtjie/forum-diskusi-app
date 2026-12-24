import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { voteComment, voteThread } from '../utils/api';
import { getVote } from './voteHelpers';

export const sendThreadVote = createAsyncThunk('vote/thread', (data) => voteThread(data));

export const sendCommentVote = createAsyncThunk('vote/comment', (data) => voteComment(data));

// Kalau tombol yang sama diklik lagi, vote dibatalkan (menjadi 0).
function createVoteData(item, userId, direction) {
  const previousVote = getVote(item, userId);
  const vote = previousVote === direction ? 0 : direction;

  return { userId, vote, previousVote };
}

export const toggleThreadVote = (thread, direction) => (dispatch, getState) => {
  const { user } = getState().auth;

  dispatch(sendThreadVote({
    threadId: thread.id,
    ...createVoteData(thread, user.id, direction),
  }));
};

export const toggleCommentVote = (threadId, comment, direction) => (dispatch, getState) => {
  const { user } = getState().auth;

  dispatch(sendCommentVote({
    threadId,
    commentId: comment.id,
    ...createVoteData(comment, user.id, direction),
  }));
};

const clearError = (state) => {
  state.error = null;
};

const setError = (state) => {
  state.error = 'Vote gagal dikirim. Coba lagi.';
};

const voteSlice = createSlice({
  name: 'vote',
  initialState: { error: null },
  reducers: { clearVoteError: clearError },
  extraReducers: (builder) => {
    builder
      .addCase(sendThreadVote.pending, clearError)
      .addCase(sendCommentVote.pending, clearError)
      .addCase(sendThreadVote.rejected, setError)
      .addCase(sendCommentVote.rejected, setError);
  },
});

export const { clearVoteError } = voteSlice.actions;
export default voteSlice.reducer;
