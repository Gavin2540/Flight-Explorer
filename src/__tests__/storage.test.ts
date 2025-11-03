import { describe, it, expect, beforeEach } from 'vitest';
import { getWatchlist, saveWatchlist, addToWatchlist, removeFromWatchlist, isInWatchlist } from '../services/storage';
import type { Flight } from '../types/flight';

// Mock localStorage
const localStorageMock = (() => {
  let store: { [key: string]: string } = {};
  return {
    getItem: (key: string) => store[key],
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

describe('Storage Service', () => {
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
  };

  beforeEach(() => {
    localStorage.clear();
  });

  it('returns empty array when no watchlist exists', () => {
    const watchlist = getWatchlist();
    expect(watchlist).toEqual([]);
  });

  it('saves and retrieves watchlist from localStorage', () => {
    const flights = [mockFlight];
    saveWatchlist(flights);
    const retrieved = getWatchlist();
    expect(retrieved).toEqual(flights);
  });

  it('adds flight to watchlist without duplicates', () => {
    addToWatchlist(mockFlight);
    addToWatchlist(mockFlight); // Try to add same flight twice
    const watchlist = getWatchlist();
    expect(watchlist).toHaveLength(1);
    expect(watchlist[0]).toEqual(mockFlight);
  });

  it('removes flight from watchlist', () => {
    addToWatchlist(mockFlight);
    removeFromWatchlist(mockFlight.id);
    const watchlist = getWatchlist();
    expect(watchlist).toHaveLength(0);
  });

  it('checks if flight is in watchlist', () => {
    addToWatchlist(mockFlight);
    expect(isInWatchlist(mockFlight.id)).toBe(true);
    expect(isInWatchlist('non-existent-id')).toBe(false);
  });
});