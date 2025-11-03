import { useEffect, useRef } from 'react';
import { Airport } from '../data/airports';
import { useAirportSearch } from '../hooks/useAirportSearch';

interface AirportInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (airport: Airport) => void;
  error?: string;
  placeholder?: string;
}

export default function AirportInput({
  id,
  label,
  value,
  onChange,
  error,
  placeholder = 'Enter airport code'
}: AirportInputProps) {
  const {
    query,
    suggestions,
    selectedIndex,
    search,
    handleKeyDown,
    setSuggestions
  } = useAirportSearch(value);

  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Close suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target as Node) &&
        !inputRef.current?.contains(e.target as Node)
      ) {
        setSuggestions([]);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setSuggestions]);

  const handleSuggestionClick = (airport: Airport) => {
    onChange(airport);
    setSuggestions([]);
    inputRef.current?.focus();
  };

  return (
    <div className="relative">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>
      <input
        ref={inputRef}
        type="text"
        id={id}
        value={query}
        onChange={e => search(e.target.value)}
        onKeyDown={e => {
          const selected = handleKeyDown(e);
          if (selected) {
            handleSuggestionClick(selected);
          }
        }}
        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
        placeholder={placeholder}
        maxLength={3}
      />
      
      {suggestions.length > 0 && (
        <div 
          ref={suggestionsRef}
          className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 shadow-lg rounded-md border border-gray-200 dark:border-gray-700"
        >
          <ul className="py-1">
            {suggestions.map((airport, index) => (
              <li 
                key={airport.code}
                onClick={() => handleSuggestionClick(airport)}
                className={`px-3 py-2 cursor-pointer text-sm ${
                  index === selectedIndex
                    ? 'bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-200'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100'
                }`}
              >
                <div className="font-medium">{airport.code}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {airport.city}, {airport.country}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && (
        <div className="text-red-600 dark:text-red-400 text-sm mt-1">{error}</div>
      )}
    </div>
  );
}