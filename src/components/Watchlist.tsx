import { Flight } from '../types/flight';
import FlightCard from './FlightCard';

interface WatchlistProps {
  flights: Flight[];
  onRemove: (flightId: string) => void;
  onViewDetails: (flight: Flight) => void;
}

const Watchlist = ({ flights, onRemove, onViewDetails }: WatchlistProps) => {
  const handleToggleWatchlist = (flight: Flight) => {
    onRemove(flight.id);
  };

  return (
    <div className="rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Watchlist</h2>
      
      {flights.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-4">No flights in watchlist</p>
      ) : (
        <div className="space-y-4">
          {flights.map((flight) => (
            <FlightCard
              key={flight.id}
              flight={flight}
              onViewDetails={onViewDetails}
              onToggleWatchlist={handleToggleWatchlist}
              isInWatchlist={(id: string) => flights.some(f => f.id === id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;