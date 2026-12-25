/**
 * Skenario pengujian voteReducer
 *
 * - voteReducer function
 *   - menyimpan pesan error ketika vote gagal dikirim
 *   - menghapus pesan error ketika vote baru dikirim
 *   - menghapus pesan error ketika clearVoteError dijalankan
 */
import { describe, expect, it } from 'vitest';
import voteReducer, { clearVoteError, sendThreadVote } from './voteSlice';

const voteData = {
  threadId: 'thread-1', userId: 'user-1', vote: 1, previousVote: 0,
};
const errorState = { error: 'Vote gagal dikirim. Coba lagi.' };

describe('voteReducer function', () => {
  it('should store the error message when the vote is rejected', () => {
    const state = voteReducer(
      { error: null },
      sendThreadVote.rejected(new Error('Gagal'), 'request-1', voteData),
    );

    expect(state).toEqual(errorState);
  });

  it('should remove the error message when a new vote is pending', () => {
    const state = voteReducer(errorState, sendThreadVote.pending('request-1', voteData));

    expect(state.error).toBeNull();
  });

  it('should remove the error message when given clearVoteError', () => {
    const state = voteReducer(errorState, clearVoteError());

    expect(state.error).toBeNull();
  });
});
