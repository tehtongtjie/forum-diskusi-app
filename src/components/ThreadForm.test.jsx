/**
 * Skenario pengujian ThreadForm
 *
 * - ThreadForm component
 *   - memanggil onSubmit dengan judul, kategori huruf kecil, dan isi diskusi
 *   - menonaktifkan tombol ketika diskusi sedang dikirim
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  describe, expect, it, vi,
} from 'vitest';
import ThreadForm from './ThreadForm';

describe('ThreadForm component', () => {
  it('should call onSubmit with the thread data', async () => {
    const onSubmit = vi.fn();
    render(<ThreadForm onSubmit={onSubmit} isSubmitting={false} />);

    await userEvent.type(screen.getByLabelText('Judul'), 'Belajar Redux');
    await userEvent.type(screen.getByLabelText('Kategori (contoh: react)'), 'React');
    await userEvent.type(screen.getByLabelText('Isi diskusi'), 'Baris satu{enter}Baris dua');
    await userEvent.click(screen.getByRole('button', { name: 'Buat diskusi' }));

    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Belajar Redux',
      category: 'react',
      body: 'Baris satu<br>Baris dua',
    });
  });

  it('should disable the button while submitting', () => {
    render(<ThreadForm onSubmit={vi.fn()} isSubmitting />);

    expect(screen.getByRole('button', { name: 'Mengirim...' })).toBeDisabled();
  });
});
