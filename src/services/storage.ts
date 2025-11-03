import type { Flight } from '../types/flight';

const STORAGE_KEY = 'flight-explorer-watchlist';

export const getWatchlist = (): Flight[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading watchlist:', error);
    return [];
  }
};

export const saveWatchlist = (flights: Flight[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(flights));
  } catch (error) {
    console.error('Error saving watchlist:', error);
  }
};

export const addToWatchlist = (flight: Flight): Flight[] => {
  const watchlist = getWatchlist();
  if (!isInWatchlist(flight.id)) {
    const newWatchlist = [...watchlist, flight];
    saveWatchlist(newWatchlist);
    return newWatchlist;
  }
  return watchlist;
};

export const removeFromWatchlist = (flightId: string): Flight[] => {
  const watchlist = getWatchlist();
  const newWatchlist = watchlist.filter(flight => flight.id !== flightId);
  saveWatchlist(newWatchlist);
  return newWatchlist;
};

export const isInWatchlist = (flightId: string): boolean => {
  const watchlist = getWatchlist();
  return watchlist.some(flight => flight.id === flightId);
};