import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le tableau de bord PulseFlow', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/PulseFlow/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
