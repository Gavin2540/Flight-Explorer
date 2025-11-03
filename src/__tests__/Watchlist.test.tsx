import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Flight } from '../types/flight';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Watchlist from '../components/Watchlist';

const mockFlight: Flight = {
  id: 'test-flight-1',
  flightNumber: 'AA123',
  airline: 'Test Airlines',
  origin: {
    code: 'JFK',
    name: 'JFK Airport',
    city: 'New York'
  },
  destination: {
    code: 'LAX',
    name: 'LAX Airport',
    city: 'Los Angeles'
  },
  departure: {
    scheduled: '2024-01-01T10:00:00Z',
    terminal: '1',
    gate: 'A1'
  },
  arrival: {
    scheduled: '2024-01-01T13:00:00Z',
    terminal: '2',
    gate: 'B2'
  },
  status: 'On Time',
  aircraft: 'Boeing 737',
  duration: '3h 00m'
} as const;

describe('Watchlist', () => {
  const mockOnRemove = vi.fn();
  const mockOnViewDetails = vi.fn();

  beforeEach(() => {
    mockOnRemove.mockClear();
    mockOnViewDetails.mockClear();
  });

  it('shows empty state message when no flights', () => {
    render(<Watchlist flights={[]} onRemove={mockOnRemove} onViewDetails={mockOnViewDetails} />);
    expect(screen.getByText(/no flights in watchlist/i)).toBeTruthy();
  });

  it('renders flight cards for watchlist items', () => {
    render(
      <Watchlist
        flights={[mockFlight]}
        onRemove={mockOnRemove}
        onViewDetails={mockOnViewDetails}
      />
    );
  expect(screen.getByText(new RegExp(mockFlight.flightNumber))).toBeTruthy();
  });

  it('calls onRemove when removing a flight', async () => {
    render(
      <Watchlist
        flights={[mockFlight]}
        onRemove={mockOnRemove}
        onViewDetails={mockOnViewDetails}
      />
    );
  await userEvent.click(screen.getByText(/remove/i));
    expect(mockOnRemove).toHaveBeenCalledWith(mockFlight.id);
  });

  it('calls onViewDetails when viewing flight details', async () => {
    render(
      <Watchlist
        flights={[mockFlight]}
        onRemove={mockOnRemove}
        onViewDetails={mockOnViewDetails}
      />
    );
    await userEvent.click(screen.getByText(/view details/i));
    expect(mockOnViewDetails).toHaveBeenCalledWith(mockFlight);
  });
});