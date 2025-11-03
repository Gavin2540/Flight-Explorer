import { useState, FormEvent } from 'react';
import { SearchFormProps } from '../types/flight';
import { validateFlightNumber } from '../utils/validation';
import { Airport } from '../data/airports';
import AirportInput from './AirportInput';

const SearchForm = ({ onSearch, isLoading }: SearchFormProps) => {
  const [searchType, setSearchType] = useState<'flightNumber' | 'route'>('flightNumber');
  const [flightNumber, setFlightNumber] = useState('');
  const [origin, setOrigin] = useState<Airport | null>(null);
  const [destination, setDestination] = useState<Airport | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (searchType === 'flightNumber') {
      // If flight number is empty, show all flights
      if (!flightNumber.trim()) {
        onSearch({});
        return;
      }
      if (!validateFlightNumber(flightNumber)) {
        setError('Invalid flight number format');
        return;
      }
      onSearch({ flightNumber });
    } else {
      // If both fields are empty, show all flights
      if (!origin?.code && !destination?.code) {
        onSearch({});
        return;
      }
      // Require both fields if either one is filled
      if (!origin?.code || !destination?.code) {
        setError('Both origin and destination are required');
        return;
      }
      onSearch({ origin: origin.code, destination: destination.code });
    }
  };

  const handleClear = () => {
    setFlightNumber('');
    setOrigin(null);
    setDestination(null);
    setError('');
    onSearch({});
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
      <div className="flex space-x-4 mb-4">
        <button
          type="button"
          className={`px-4 py-2 rounded transition-colors ${
            searchType === 'flightNumber'
              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
              : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
          onClick={() => setSearchType('flightNumber')}
        >
          Flight Number
        </button>
        <button
          type="button"
          className={`px-4 py-2 rounded transition-colors ${
            searchType === 'route'
              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
              : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
          onClick={() => setSearchType('route')}
        >
          Route
        </button>
      </div>

      {searchType === 'flightNumber' ? (
        <div>
          <label htmlFor="flightNumber" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Flight Number (e.g., AA123)
          </label>
          <input
            type="text"
            id="flightNumber"
            value={flightNumber}
            onChange={(e) => setFlightNumber(e.target.value.toUpperCase())}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            placeholder="Enter flight number"
            maxLength={6}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AirportInput
            id="origin"
            label="Origin Airport"
            value={origin?.code || ''}
            onChange={setOrigin}
            placeholder="e.g., JFK"
          />
          <AirportInput
            id="destination"
            label="Destination Airport"
            value={destination?.code || ''}
            onChange={setDestination}
            placeholder="e.g., LAX"
          />
        </div>
      )}

      {error && (
        <div className="text-red-600 dark:text-red-400 text-sm mt-2">{error}</div>
      )}

      <div className="mt-4 space-y-2">
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${
            isLoading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isLoading ? 'Searching...' : 'Search Flights'}
        </button>
        
        {(flightNumber || origin || destination) && (
          <button
            type="button"
            onClick={handleClear}
            disabled={isLoading}
            className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          >
            Clear Search
          </button>
        )}
      </div>
    </form>
  );
};

export default SearchForm;