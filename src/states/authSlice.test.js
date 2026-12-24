/**
 * Skenario pengujian authSlice
 *
 * - reducer
 *   - menyimpan data pengguna ketika login berhasil
 *   - menyimpan pesan error ketika login gagal
 *   - menghapus data pengguna ketika logout
 *
 * - loginUser thunk
 *   - menyimpan token dan mengambil profil ketika login berhasil
 *   - tidak menyimpan token ketika login gagal
 *
 * - checkAuth thunk
 *   - tidak memanggil API ketika token tidak ada
 */
import {
  describe, expect, it, vi,
} from 'vitest';
import {
  getAccessToken, getOwnProfile, login, putAccessToken,
} from '../utils/api';
import authReducer, { checkAuth, loginUser, logoutUser } from './authSlice';

vi.mock('../utils/api');

const user = { id: 'user-1', name: 'Budi' };
const credentials = { email: 'budi@mail.com', password: 'rahasia' };
const initialState = authReducer(undefined, { type: 'UNKNOWN' });

describe('authSlice reducer', () => {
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

describe('loginUser thunk', () => {
  it('should save the token and return the profile when login succeeds', async () => {
    login.mockResolvedValue('token-123');
    getOwnProfile.mockResolvedValue(user);
    const dispatch = vi.fn();

    await loginUser(credentials)(dispatch, () => ({}));

    const [, [fulfilledAction]] = dispatch.mock.calls;
    expect(login).toHaveBeenCalledWith(credentials);
    expect(putAccessToken).toHaveBeenCalledWith('token-123');
    expect(fulfilledAction.payload).toEqual(user);
  });

  it('should not save a token when login fails', async () => {
    login.mockRejectedValue(new Error('Password salah'));
    const dispatch = vi.fn();

    await loginUser(credentials)(dispatch, () => ({}));

    const [, [rejectedAction]] = dispatch.mock.calls;
    expect(putAccessToken).not.toHaveBeenCalled();
    expect(rejectedAction.type).toBe(loginUser.rejected.type);
    expect(rejectedAction.error.message).toBe('Password salah');
  });
});

describe('checkAuth thunk', () => {
  it('should not call the API when there is no token', async () => {
    getAccessToken.mockReturnValue(null);
    const dispatch = vi.fn();

    await checkAuth()(dispatch, () => ({}));

    const [, [fulfilledAction]] = dispatch.mock.calls;
    expect(getOwnProfile).not.toHaveBeenCalled();
    expect(fulfilledAction.payload).toBeNull();
  });
});
