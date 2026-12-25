/**
 * Skenario pengujian CommentForm
 *
 * - CommentForm component
 *   - mengirim komentar lalu mengosongkan kolom ketika berhasil
 *   - tidak mengosongkan kolom ketika komentar gagal dikirim
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  describe, expect, it, vi,
} from 'vitest';
import CommentForm from './CommentForm';

describe('CommentForm component', () => {
  it('should send the comment and clear the field when it succeeds', async () => {
    const onSubmit = vi.fn().mockResolvedValue(true);
    render(<CommentForm onSubmit={onSubmit} isSubmitting={false} />);

    await userEvent.type(screen.getByLabelText('Tulis komentar'), 'Mantap');
    await userEvent.click(screen.getByRole('button', { name: 'Kirim komentar' }));

    expect(onSubmit).toHaveBeenCalledWith('Mantap');
    expect(screen.getByLabelText('Tulis komentar')).toHaveValue('');
  });

  it('should keep the text when the comment fails to send', async () => {
    const onSubmit = vi.fn().mockResolvedValue(false);
    render(<CommentForm onSubmit={onSubmit} isSubmitting={false} />);

    await userEvent.type(screen.getByLabelText('Tulis komentar'), 'Mantap');
    await userEvent.click(screen.getByRole('button', { name: 'Kirim komentar' }));

    expect(screen.getByLabelText('Tulis komentar')).toHaveValue('Mantap');
  });
});
