/**
 * Skenario pengujian threadsSlice
 *
 * - reducer
 *   - mengembalikan state awal ketika action tidak dikenal
 *   - menyimpan daftar thread ketika fetchThreads berhasil
 *   - menyimpan kategori yang dipilih ketika setCategory dijalankan
 *   - langsung menambah vote ketika vote baru dikirim (optimistic)
 *   - mengembalikan vote semula ketika vote gagal dikirim
 *
 * - fetchThreads thunk
 *   - menggabungkan thread dengan data pembuatnya ketika API berhasil
 *   - mengirim action rejected ketika API gagal
 */
import {
  describe, expect, it, vi,
} from 'vitest';
import { getAllThreads, getAllUsers } from '../utils/api';
import threadsReducer, { fetchThreads, setCategory } from './threadsSlice';
import { sendThreadVote } from './voteSlice';

vi.mock('../utils/api');

const user = { id: 'user-1', name: 'Budi' };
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

describe('threadsSlice reducer', () => {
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

describe('fetchThreads thunk', () => {
  it('should combine threads with their owners when the API succeeds', async () => {
    getAllThreads.mockResolvedValue([thread]);
    getAllUsers.mockResolvedValue([user]);
    const dispatch = vi.fn();

    await fetchThreads()(dispatch, () => ({}));

    const [[pendingAction], [fulfilledAction]] = dispatch.mock.calls;
    expect(pendingAction.type).toBe(fetchThreads.pending.type);
    expect(fulfilledAction.type).toBe(fetchThreads.fulfilled.type);
    expect(fulfilledAction.payload).toEqual([{ ...thread, owner: user }]);
  });

  it('should dispatch a rejected action when the API fails', async () => {
    getAllThreads.mockRejectedValue(new Error('Server bermasalah'));
    getAllUsers.mockResolvedValue([user]);
    const dispatch = vi.fn();

    await fetchThreads()(dispatch, () => ({}));

    const [, [rejectedAction]] = dispatch.mock.calls;
    expect(rejectedAction.type).toBe(fetchThreads.rejected.type);
    expect(rejectedAction.error.message).toBe('Server bermasalah');
  });
});
