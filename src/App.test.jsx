import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders application header', () => {
  render(<App />);
  const headerElement = screen.getByText(/welcome to anime ebook/i);
  expect(headerElement).toBeDefined();
});
