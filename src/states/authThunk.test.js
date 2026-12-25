/**
 * Skenario pengujian auth thunk
 *
 * - loginUser thunk
 *   - menyimpan token lalu mengirim action fulfilled berisi profil ketika login berhasil
 *   - tidak menyimpan token dan mengirim action rejected ketika login gagal
 *
 * - checkAuth thunk
 *   - mengirim action fulfilled berisi profil ketika token masih ada
 *   - tidak memanggil API ketika token tidak ada
 */
import {
  beforeEach, describe, expect, it, vi,
} from 'vitest';
import {
  getAccessToken, getOwnProfile, login, putAccessToken,
} from '../utils/api';
import { checkAuth, loginUser } from './authSlice';

vi.mock('../utils/api');

const user = { id: 'user-1', name: 'Budi' };
const credentials = { email: 'budi@mail.com', password: 'rahasia' };

describe('auth thunk', () => {
  let dispatch;
  const getState = () => ({});

  beforeEach(() => {
    dispatch = vi.fn();
  });

  describe('loginUser thunk', () => {
    it('should save the token and dispatch a fulfilled action when login succeeds', async () => {
      login.mockResolvedValue('token-123');
      getOwnProfile.mockResolvedValue(user);

      await loginUser(credentials)(dispatch, getState);

      expect(login).toHaveBeenCalledWith(credentials);
      expect(putAccessToken).toHaveBeenCalledWith('token-123');
      expect(dispatch).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ type: loginUser.pending.type }),
      );
      expect(dispatch).toHaveBeenNthCalledWith(2, expect.objectContaining({
        type: loginUser.fulfilled.type,
        payload: user,
      }));
    });

    it('should not save a token and dispatch a rejected action when login fails', async () => {
      login.mockRejectedValue(new Error('Password salah'));

      await loginUser(credentials)(dispatch, getState);

      expect(putAccessToken).not.toHaveBeenCalled();
      expect(dispatch).toHaveBeenNthCalledWith(2, expect.objectContaining({
        type: loginUser.rejected.type,
        error: expect.objectContaining({ message: 'Password salah' }),
      }));
    });
  });

  describe('checkAuth thunk', () => {
    it('should dispatch a fulfilled action with the profile when there is a token', async () => {
      getAccessToken.mockReturnValue('token-123');
      getOwnProfile.mockResolvedValue(user);

      await checkAuth()(dispatch, getState);

      expect(dispatch).toHaveBeenNthCalledWith(2, expect.objectContaining({
        type: checkAuth.fulfilled.type,
        payload: user,
      }));
    });

    it('should not call the API when there is no token', async () => {
      getAccessToken.mockReturnValue(null);

      await checkAuth()(dispatch, getState);

      expect(getOwnProfile).not.toHaveBeenCalled();
      expect(dispatch).toHaveBeenNthCalledWith(2, expect.objectContaining({
        type: checkAuth.fulfilled.type,
        payload: null,
      }));
    });
  });
});
