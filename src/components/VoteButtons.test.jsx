/**
 * Skenario pengujian VoteButtons
 *
 * - VoteButtons component
 *   - menampilkan jumlah vote
 *   - menandai tombol yang sudah dipilih pengguna
 *   - memanggil onVote dengan nilai yang sesuai ketika tombol diklik
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  describe, expect, it, vi,
} from 'vitest';
import VoteButtons from './VoteButtons';

describe('VoteButtons component', () => {
  it('should show the number of votes', () => {
    render(<VoteButtons upVotesBy={['user-1', 'user-2']} downVotesBy={['user-3']} onVote={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Suka, 2 vote' })).toHaveTextContent('2');
    expect(screen.getByRole('button', { name: 'Tidak suka, 1 vote' })).toHaveTextContent('1');
  });

  it('should mark the button that the user has chosen', () => {
    render(<VoteButtons upVotesBy={['user-1']} downVotesBy={[]} userId="user-1" onVote={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Suka, 1 vote' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Tidak suka, 0 vote' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('should call onVote with the right value when a button is clicked', async () => {
    const onVote = vi.fn();
    render(<VoteButtons upVotesBy={[]} downVotesBy={[]} onVote={onVote} />);

    await userEvent.click(screen.getByRole('button', { name: 'Suka, 0 vote' }));
    await userEvent.click(screen.getByRole('button', { name: 'Tidak suka, 0 vote' }));

    expect(onVote).toHaveBeenNthCalledWith(1, 1);
    expect(onVote).toHaveBeenNthCalledWith(2, -1);
  });
});
