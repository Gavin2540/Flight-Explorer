import React from 'react';
import { FlightStatus } from '../types/flight';

interface FilterControlsProps {
  onFilterChange: (filters: FilterState) => void;
  className?: string;
}

export interface FilterState {
  status: FlightStatus | 'all';
  airline: string;
  timeRange: 'all' | 'today' | '24h' | 'week';
}

const FilterControls: React.FC<FilterControlsProps> = ({ onFilterChange, className = '' }) => {
  const [filters, setFilters] = React.useState<FilterState>({
    status: 'all',
    airline: '',
    timeRange: 'all',
  });

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const defaultFilters: FilterState = { status: 'all', airline: '', timeRange: 'all' };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Status
        </label>
        <select
          id="status"
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
          className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
        >
          <option value="all">All Statuses</option>
          <option value="scheduled">Scheduled</option>
          <option value="active">Active</option>
          <option value="delayed">Delayed</option>
          <option value="landed">Landed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="flex items-center justify-end space-x-2">
        <button
          type="button"
          onClick={clearFilters}
          className="text-sm px-3 py-2 rounded bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200"
        >
          Clear Filters
        </button>
      </div>

      <div>
        <label htmlFor="airline" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Airline
        </label>
        <input
          type="text"
          id="airline"
          value={filters.airline}
          onChange={(e) => handleFilterChange('airline', e.target.value)}
          placeholder="Filter by airline"
          className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
        />
      </div>

      <div>
        <label htmlFor="timeRange" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Time Range
        </label>
        <select
          id="timeRange"
          value={filters.timeRange}
          onChange={(e) => handleFilterChange('timeRange', e.target.value)}
          className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
        >
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="24h">Next 24 Hours</option>
          <option value="week">Next 7 Days</option>
        </select>
      </div>
    </div>
  );
};

export default FilterControls;