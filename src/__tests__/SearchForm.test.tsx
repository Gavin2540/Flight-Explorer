/// <reference types="vitest" />
/// <reference types="@testing-library/jest-dom" />
import { describe, it, expect, vi, beforeEach } from 'vitest';
// jest-dom matchers are added in src/__tests__/setup.ts; no local extend needed
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchForm from '../components/SearchForm';

describe('SearchForm', () => {
  const mockOnSearch = vi.fn();

  beforeEach(() => {
    mockOnSearch.mockClear();
  });

  it('renders flight number search by default', () => {
    render(<SearchForm onSearch={mockOnSearch} isLoading={false} />);
    expect(screen.getByLabelText(/flight number/i)).toBeTruthy();
  });

  it('switches to route search when route button is clicked', async () => {
    render(<SearchForm onSearch={mockOnSearch} isLoading={false} />);
    await userEvent.click(screen.getByText(/route/i));
  expect(screen.getByLabelText(/origin airport/i)).toBeTruthy();
  expect(screen.getByLabelText(/destination airport/i)).toBeTruthy();
  });

  it('validates flight number format', async () => {
    render(<SearchForm onSearch={mockOnSearch} isLoading={false} />);
    const input = screen.getByLabelText(/flight number/i);
    
    await userEvent.type(input, 'invalid');
    fireEvent.click(screen.getByRole('button', { name: /search flights/i }));
    
  expect(screen.getByText(/invalid flight number format/i)).toBeTruthy();
    expect(mockOnSearch).not.toHaveBeenCalled();
  });

  it('calls onSearch with valid flight number', async () => {
    render(<SearchForm onSearch={mockOnSearch} isLoading={false} />);
    const input = screen.getByLabelText(/flight number/i);
    
    await userEvent.type(input, 'AA123');
    fireEvent.click(screen.getByRole('button', { name: /search flights/i }));
    
  expect(mockOnSearch).toHaveBeenCalledWith({ flightNumber: 'AA123' });
  });

  it('validates airport codes in route search', async () => {
    render(<SearchForm onSearch={mockOnSearch} isLoading={false} />);
    await userEvent.click(screen.getByText(/route/i));
    
    const origin = screen.getByLabelText(/origin airport/i);
    const destination = screen.getByLabelText(/destination airport/i);
    
    await userEvent.type(origin, 'JFK');
    // type an invalid 2-char code (maxLength=3 prevents longer input from being registered)
    await userEvent.type(destination, '12');
    fireEvent.click(screen.getByRole('button', { name: /search flights/i }));
    
  expect(screen.getByText(/both origin and destination are required/i)).toBeTruthy();
    expect(mockOnSearch).not.toHaveBeenCalled();
  });

  it('disables search button when loading', () => {
    render(<SearchForm onSearch={mockOnSearch} isLoading={true} />);
    const btn = screen.getByRole('button', { name: /searching/i });
    expect((btn as HTMLButtonElement).disabled).toBe(true);
  });
});