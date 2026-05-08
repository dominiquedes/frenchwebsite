import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hero title', () => {
  render(<App />);
  expect(screen.getByText(/Des Alpes à Tahiti/i)).toBeInTheDocument();
});
