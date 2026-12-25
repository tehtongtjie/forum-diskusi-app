/**
 * Skenario pengujian leaderboardReducer
 *
 * - leaderboardReducer function
 *   - mengubah status menjadi loading ketika data mulai dimuat
 *   - menyimpan daftar peringkat ketika fetchLeaderboard berhasil
 *   - menyimpan pesan error ketika fetchLeaderboard gagal
 */
import { describe, expect, it } from 'vitest';
import leaderboardReducer, { fetchLeaderboard } from './leaderboardSlice';

const initialState = leaderboardReducer(undefined, { type: 'UNKNOWN' });
const leaderboards = [{ user: { id: 'user-1', name: 'Budi' }, score: 50 }];

describe('leaderboardReducer function', () => {
  it('should change the status to loading when fetchLeaderboard is pending', () => {
    const state = leaderboardReducer(
      { ...initialState, error: 'Error lama' },
      fetchLeaderboard.pending('request-1'),
    );

    expect(state.status).toBe('loading');
    expect(state.error).toBeNull();
  });

  it('should store the leaderboard when fetchLeaderboard is fulfilled', () => {
    const state = leaderboardReducer(
      initialState,
      fetchLeaderboard.fulfilled(leaderboards, 'request-1'),
    );

    expect(state.status).toBe('success');
    expect(state.items).toEqual(leaderboards);
  });

  it('should store the error message when fetchLeaderboard is rejected', () => {
    const state = leaderboardReducer(
      initialState,
      fetchLeaderboard.rejected(new Error('Server bermasalah'), 'request-1'),
    );

    expect(state.status).toBe('failed');
    expect(state.error).toBe('Server bermasalah');
  });
});
