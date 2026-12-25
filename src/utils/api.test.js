/**
 * Skenario pengujian api
 *
 * - getAllThreads function
 *   - mengembalikan daftar thread ketika server membalas data
 *   - menampilkan pesan yang mudah dipahami ketika server membalas halaman HTML
 *   - menampilkan pesan yang mudah dipahami ketika server tidak bisa dihubungi
 */
import {
  afterEach, beforeEach, describe, expect, it, vi,
} from 'vitest';
import { getAllThreads } from './api';

const SERVER_ERROR = 'Server sedang bermasalah. Coba lagi nanti.';

describe('getAllThreads function', () => {
  beforeEach(() => {
    // Dibuat tiruan, karena localStorage tidak selalu tersedia di semua versi Node.js.
    vi.stubGlobal('localStorage', { getItem: () => null });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should return threads when the server responds with data', async () => {
    const threads = [{ id: 'thread-1' }];
    const body = JSON.stringify({ status: 'success', data: { threads } });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body)));

    await expect(getAllThreads()).resolves.toEqual(threads);
  });

  it('should throw a clear message when the server responds with HTML', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<!DOCTYPE html>')));

    await expect(getAllThreads()).rejects.toThrow(SERVER_ERROR);
  });

  it('should throw a clear message when the server cannot be reached', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    await expect(getAllThreads()).rejects.toThrow(SERVER_ERROR);
  });
});
