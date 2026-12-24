import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Bersihkan tampilan setelah tiap pengujian, supaya tidak saling memengaruhi.
afterEach(() => {
  cleanup();
});
