/**
 * Skenario pengujian CategoryFilter
 *
 * - CategoryFilter component
 *   - menampilkan pilihan semua kategori dan setiap kategori
 *   - memanggil onChange dengan kategori yang dipilih
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  describe, expect, it, vi,
} from 'vitest';
import CategoryFilter from './CategoryFilter';

describe('CategoryFilter component', () => {
  it('should show all categories as options', () => {
    render(<CategoryFilter categories={['react', 'redux']} selected="" onChange={vi.fn()} />);

    const options = screen.getAllByRole('option').map((option) => option.textContent);
    expect(options).toEqual(['Semua kategori', 'react', 'redux']);
  });

  it('should call onChange with the selected category', async () => {
    const onChange = vi.fn();
    render(<CategoryFilter categories={['react', 'redux']} selected="" onChange={onChange} />);

    await userEvent.selectOptions(screen.getByLabelText('Kategori'), 'redux');

    expect(onChange).toHaveBeenCalledWith('redux');
  });
});
