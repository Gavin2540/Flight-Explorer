import React from 'react';
import { FlightCardProps } from '../types/flight';
import { formatDateTime } from '../utils/validation';
import StatusBadge from './StatusBadge';

const FlightCard: React.FC<FlightCardProps> = ({
  flight,
  onViewDetails,
  onToggleWatchlist,
  isInWatchlist,
}) => {
  const watchlistStatus = isInWatchlist(flight.id);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-xl">
            ✈️
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {flight.airline} <span className="text-sm text-gray-500 dark:text-gray-400">{flight.flightNumber}</span>
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{flight.aircraft}</p>
          </div>
        </div>
        <StatusBadge status={flight.status} />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 items-center">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">From</p>
          <p className="font-semibold text-gray-900 dark:text-gray-100">{flight.origin.code}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">{flight.origin.city}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{formatDateTime(flight.departure.scheduled)}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">To</p>
          <p className="font-semibold text-gray-900 dark:text-gray-100">{flight.destination.code}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">{flight.destination.city}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{formatDateTime(flight.arrival.scheduled)}</p>
        </div>
      </div>

      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <button onClick={() => onViewDetails(flight)} className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium">
          View Details
        </button>
        <button
          onClick={() => onToggleWatchlist(flight)}
          className={`text-sm font-medium ${
            watchlistStatus 
              ? 'text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300'
              : 'text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-300'
          }`}
        >
          {watchlistStatus ? 'Remove' : 'Add'}
        </button>
      </div>
    </div>
  );
};

export default FlightCard;