/**
 * Skenario pengujian threadsReducer
 *
 * - threadsReducer function
 *   - mengembalikan state awal ketika action tidak dikenal
 *   - menyimpan daftar thread ketika fetchThreads berhasil
 *   - menyimpan kategori yang dipilih ketika setCategory dijalankan
 *   - langsung menambah vote ketika vote baru dikirim (optimistic)
 *   - mengembalikan vote semula ketika vote gagal dikirim
 */
import { describe, expect, it } from 'vitest';
import threadsReducer, { fetchThreads, setCategory } from './threadsSlice';
import { sendThreadVote } from './voteSlice';

const thread = {
  id: 'thread-1',
  title: 'Belajar Redux',
  ownerId: 'user-1',
  upVotesBy: [],
  downVotesBy: [],
};
const initialState = threadsReducer(undefined, { type: 'UNKNOWN' });
const voteData = {
  threadId: 'thread-1', userId: 'user-1', vote: 1, previousVote: 0,
};

describe('threadsReducer function', () => {
  it('should return the initial state when given an unknown action', () => {
    expect(initialState.items).toEqual([]);
    expect(initialState.status).toBe('idle');
    expect(initialState.selectedCategory).toBe('');
  });

  it('should store threads when fetchThreads is fulfilled', () => {
    const state = threadsReducer(initialState, fetchThreads.fulfilled([thread], 'request-1'));

    expect(state.status).toBe('success');
    expect(state.items).toEqual([thread]);
  });

  it('should store the selected category when given setCategory', () => {
    const state = threadsReducer(initialState, setCategory('react'));

    expect(state.selectedCategory).toBe('react');
  });

  it('should add the vote immediately when the vote is pending', () => {
    const state = threadsReducer(
      { ...initialState, items: [thread] },
      sendThreadVote.pending('request-1', voteData),
    );

    expect(state.items[0].upVotesBy).toEqual(['user-1']);
  });

  it('should restore the previous vote when the vote is rejected', () => {
    const votedThread = { ...thread, upVotesBy: ['user-1'] };
    const state = threadsReducer(
      { ...initialState, items: [votedThread] },
      sendThreadVote.rejected(new Error('Gagal'), 'request-1', voteData),
    );

    expect(state.items[0].upVotesBy).toEqual([]);
  });
});
