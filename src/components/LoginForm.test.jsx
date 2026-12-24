/**
 * Skenario pengujian LoginForm
 *
 * - LoginForm component
 *   - menampilkan teks yang diketik di kolom email dan password
 *   - memanggil onSubmit dengan email dan password ketika tombol Masuk diklik
 *   - menonaktifkan tombol ketika login sedang diproses
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  describe, expect, it, vi,
} from 'vitest';
import LoginForm from './LoginForm';

describe('LoginForm component', () => {
  it('should show the typed email and password', async () => {
    render(<LoginForm onSubmit={vi.fn()} isSubmitting={false} />);

    await userEvent.type(screen.getByLabelText('Email'), 'budi@mail.com');
    await userEvent.type(screen.getByLabelText('Password'), 'rahasia');

    expect(screen.getByLabelText('Email')).toHaveValue('budi@mail.com');
    expect(screen.getByLabelText('Password')).toHaveValue('rahasia');
  });

  it('should call onSubmit with email and password when the button is clicked', async () => {
    const onSubmit = vi.fn();
    render(<LoginForm onSubmit={onSubmit} isSubmitting={false} />);

    await userEvent.type(screen.getByLabelText('Email'), 'budi@mail.com');
    await userEvent.type(screen.getByLabelText('Password'), 'rahasia');
    await userEvent.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(onSubmit).toHaveBeenCalledWith({ email: 'budi@mail.com', password: 'rahasia' });
  });

  it('should disable the button while submitting', () => {
    render(<LoginForm onSubmit={vi.fn()} isSubmitting />);

    expect(screen.getByRole('button', { name: 'Memproses...' })).toBeDisabled();
  });
});
