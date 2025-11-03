import { useState, useEffect } from 'react';
import type { Flight } from '../types/flight';
import { getWatchlist, saveWatchlist } from '../services/storage';

export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState<Flight[]>([]);

  useEffect(() => {
    // Load watchlist from localStorage on mount
    const savedWatchlist = getWatchlist();
    setWatchlist(savedWatchlist);
  }, []);

  const addFlight = (flight: Flight) => {
    if (!watchlist.some(f => f.id === flight.id)) {
      const newWatchlist = [...watchlist, flight];
      setWatchlist(newWatchlist);
      saveWatchlist(newWatchlist);
    }
  };

  const removeFlight = (flightId: string) => {
    const newWatchlist = watchlist.filter(f => f.id !== flightId);
    setWatchlist(newWatchlist);
    saveWatchlist(newWatchlist);
  };

  const isInWatchlist = (flightId: string): boolean => {
    return watchlist.some(flight => flight.id === flightId);
  };

  return {
    watchlist,
    addFlight,
    removeFlight,
    isInWatchlist,
  };
};