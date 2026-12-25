/**
 * Skenario pengujian threads thunk
 *
 * - fetchThreads thunk
 *   - mengirim action pending lalu fulfilled berisi thread dan pembuatnya ketika API berhasil
 *   - mengirim action pending lalu rejected berisi pesan error ketika API gagal
 *
 * - addThread thunk
 *   - mengirim action pending lalu fulfilled berisi thread baru ketika API berhasil
 *   - mengirim action pending lalu rejected berisi pesan error ketika API gagal
 */
import {
  beforeEach, describe, expect, it, vi,
} from 'vitest';
import { createThread, getAllThreads, getAllUsers } from '../utils/api';
import { addThread, fetchThreads } from './threadsSlice';

vi.mock('../utils/api');

const user = { id: 'user-1', name: 'Budi' };
const thread = { id: 'thread-1', title: 'Belajar Redux', ownerId: 'user-1' };
const newThread = { title: 'Belajar Redux', category: 'redux', body: 'Isi diskusi' };

describe('threads thunk', () => {
  let dispatch;
  const getState = () => ({});

  beforeEach(() => {
    dispatch = vi.fn();
  });

  describe('fetchThreads thunk', () => {
    it('should dispatch pending and fulfilled actions when the API succeeds', async () => {
      getAllThreads.mockResolvedValue([thread]);
      getAllUsers.mockResolvedValue([user]);

      await fetchThreads()(dispatch, getState);

      expect(dispatch).toHaveBeenCalledTimes(2);
      expect(dispatch).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ type: fetchThreads.pending.type }),
      );
      expect(dispatch).toHaveBeenNthCalledWith(2, expect.objectContaining({
        type: fetchThreads.fulfilled.type,
        payload: [{ ...thread, owner: user }],
      }));
    });

    it('should dispatch pending and rejected actions when the API fails', async () => {
      getAllThreads.mockRejectedValue(new Error('Server bermasalah'));
      getAllUsers.mockResolvedValue([user]);

      await fetchThreads()(dispatch, getState);

      expect(dispatch).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ type: fetchThreads.pending.type }),
      );
      expect(dispatch).toHaveBeenNthCalledWith(2, expect.objectContaining({
        type: fetchThreads.rejected.type,
        error: expect.objectContaining({ message: 'Server bermasalah' }),
      }));
    });
  });

  describe('addThread thunk', () => {
    it('should dispatch pending and fulfilled actions when the API succeeds', async () => {
      createThread.mockResolvedValue(thread);

      await addThread(newThread)(dispatch, getState);

      expect(createThread).toHaveBeenCalledWith(newThread);
      expect(dispatch).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ type: addThread.pending.type }),
      );
      expect(dispatch).toHaveBeenNthCalledWith(2, expect.objectContaining({
        type: addThread.fulfilled.type,
        payload: thread,
      }));
    });

    it('should dispatch pending and rejected actions when the API fails', async () => {
      createThread.mockRejectedValue(new Error('Judul wajib diisi'));

      await addThread(newThread)(dispatch, getState);

      expect(dispatch).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ type: addThread.pending.type }),
      );
      expect(dispatch).toHaveBeenNthCalledWith(2, expect.objectContaining({
        type: addThread.rejected.type,
        error: expect.objectContaining({ message: 'Judul wajib diisi' }),
      }));
    });
  });
});
