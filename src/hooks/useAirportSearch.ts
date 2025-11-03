import { useState, useCallback } from 'react';
import { TOP_AIRPORTS, Airport } from '../data/airports';

export function useAirportSearch(initialQuery = '') {
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState<Airport[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const search = useCallback((searchQuery: string) => {
    const normalized = searchQuery.toLowerCase().trim();
    setQuery(searchQuery);

    if (!normalized) {
      setSuggestions([]);
      return;
    }

    const matches = TOP_AIRPORTS.filter(airport => 
      airport.code.toLowerCase().includes(normalized) ||
      airport.city.toLowerCase().includes(normalized) ||
      airport.name.toLowerCase().includes(normalized)
    ).slice(0, 5); // Limit to top 5 matches

    setSuggestions(matches);
    setSelectedIndex(-1);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!suggestions.length) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : prev);
        break;
      case 'Enter':
        if (selectedIndex >= 0) {
          e.preventDefault();
          return suggestions[selectedIndex];
        }
        break;
      case 'Escape':
        setSuggestions([]);
        setSelectedIndex(-1);
        break;
    }
  }, [suggestions, selectedIndex]);

  return {
    query,
    suggestions,
    selectedIndex,
    search,
    handleKeyDown,
    setSuggestions,
    setSelectedIndex
  };
}

export type AirportSearchHook = ReturnType<typeof useAirportSearch>;