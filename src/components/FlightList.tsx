import React from 'react';
import FlightCard from './FlightCard';
import { Flight } from '../types/flight';

interface FlightListProps {
  flights: Flight[];
  onViewDetails: (flight: Flight) => void;
  onToggleWatchlist: (flight: Flight) => void;
  isInWatchlist: (id: string) => boolean;
}

const FlightList: React.FC<FlightListProps> = ({
  flights,
  onViewDetails,
  onToggleWatchlist,
  isInWatchlist,
}) => {
  if (flights.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No flights found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
      {flights.map((flight) => (
        <FlightCard
          key={flight.id}
          flight={flight}
          onViewDetails={onViewDetails}
          onToggleWatchlist={onToggleWatchlist}
          isInWatchlist={isInWatchlist}
        />
      ))}
    </div>
  );
};

export default FlightList;