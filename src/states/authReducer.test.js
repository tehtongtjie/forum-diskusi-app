/**
 * Skenario pengujian authReducer
 *
 * - authReducer function
 *   - menyimpan data pengguna ketika login berhasil
 *   - menyimpan pesan error ketika login gagal
 *   - menghapus data pengguna ketika logout
 */
import { describe, expect, it } from 'vitest';
import authReducer, { loginUser, logoutUser } from './authSlice';

const user = { id: 'user-1', name: 'Budi' };
const credentials = { email: 'budi@mail.com', password: 'rahasia' };
const initialState = authReducer(undefined, { type: 'UNKNOWN' });

describe('authReducer function', () => {
  it('should store the user when loginUser is fulfilled', () => {
    const state = authReducer(
      { ...initialState, isSubmitting: true },
      loginUser.fulfilled(user, 'request-1', credentials),
    );

    expect(state.user).toEqual(user);
    expect(state.isSubmitting).toBe(false);
  });

  it('should store the error message when loginUser is rejected', () => {
    const state = authReducer(
      initialState,
      loginUser.rejected(new Error('Password salah'), 'request-1', credentials),
    );

    expect(state.user).toBeNull();
    expect(state.error).toBe('Password salah');
  });

  it('should remove the user when logoutUser is fulfilled', () => {
    const state = authReducer({ ...initialState, user }, logoutUser.fulfilled());

    expect(state.user).toBeNull();
  });
});
