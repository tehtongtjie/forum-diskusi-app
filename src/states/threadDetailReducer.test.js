/**
 * Skenario pengujian threadDetailReducer
 *
 * - threadDetailReducer function
 *   - menyimpan detail thread ketika fetchThreadDetail berhasil
 *   - mengabaikan hasil dari thread lain yang sudah tidak dibuka
 *   - menambah komentar baru di urutan paling atas ketika addComment berhasil
 *   - langsung menambah vote komentar ketika vote baru dikirim (optimistic)
 *   - mengembalikan vote komentar semula ketika vote gagal dikirim
 */
import { describe, expect, it } from 'vitest';
import threadDetailReducer, { addComment, fetchThreadDetail } from './threadDetailSlice';
import { sendCommentVote } from './voteSlice';

const comment = {
  id: 'comment-1', content: 'Komentar lama', upVotesBy: [], downVotesBy: [],
};
const thread = { id: 'thread-1', title: 'Belajar Redux', comments: [comment] };
const openedState = {
  ...threadDetailReducer(undefined, { type: 'UNKNOWN' }),
  activeId: 'thread-1',
  thread,
};
const voteData = {
  threadId: 'thread-1', commentId: 'comment-1', userId: 'user-1', vote: 1, previousVote: 0,
};

describe('threadDetailReducer function', () => {
  it('should store the thread when fetchThreadDetail is fulfilled', () => {
    const state = threadDetailReducer(
      { ...openedState, thread: null },
      fetchThreadDetail.fulfilled(thread, 'request-1', 'thread-1'),
    );

    expect(state.status).toBe('success');
    expect(state.thread).toEqual(thread);
  });

  it('should ignore the result of a thread that is no longer opened', () => {
    const otherThread = { ...thread, id: 'thread-2' };
    const state = threadDetailReducer(
      openedState,
      fetchThreadDetail.fulfilled(otherThread, 'request-1', 'thread-2'),
    );

    expect(state.thread).toEqual(thread);
  });

  it('should add the new comment to the top when addComment is fulfilled', () => {
    const newComment = { ...comment, id: 'comment-2', content: 'Komentar baru' };
    const state = threadDetailReducer(
      openedState,
      addComment.fulfilled(newComment, 'request-1', { threadId: 'thread-1', content: 'Komentar baru' }),
    );

    expect(state.thread.comments).toEqual([newComment, comment]);
  });

  it('should add the comment vote immediately when the vote is pending', () => {
    const state = threadDetailReducer(openedState, sendCommentVote.pending('request-1', voteData));

    expect(state.thread.comments[0].upVotesBy).toEqual(['user-1']);
  });

  it('should restore the previous comment vote when the vote is rejected', () => {
    const votedThread = { ...thread, comments: [{ ...comment, upVotesBy: ['user-1'] }] };
    const state = threadDetailReducer(
      { ...openedState, thread: votedThread },
      sendCommentVote.rejected(new Error('Gagal'), 'request-1', voteData),
    );

    expect(state.thread.comments[0].upVotesBy).toEqual([]);
  });
});
