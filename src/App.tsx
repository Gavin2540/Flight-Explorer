import { useState, useEffect } from 'react';
import type { Flight, SearchParams } from './types/flight';
import { fetchFlights } from './services/api';
import { useWatchlist } from './hooks/useWatchlist';

import SearchForm from './components/SearchForm';
import FlightList from './components/FlightList';
import FlightDetails from './components/FlightDetails';
import Watchlist from './components/Watchlist';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import Header from './components/Header';
import FilterControls, { FilterState } from './components/FilterControls';


function App() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [filteredFlights, setFilteredFlights] = useState<Flight[]>([]);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
    const [filters, setFilters] = useState<FilterState>({
      status: 'all',
      airline: '',
      timeRange: 'all'
    });
  
  const { watchlist, addFlight, removeFlight, isInWatchlist } = useWatchlist();

  useEffect(() => {
    loadFlights();
  }, []);

  const loadFlights = async () => {
    try {
      setLoading(true);
      const data = await fetchFlights();
      setFlights(data);
      setFilteredFlights(data);
      setError(null);
    } catch (err) {
      setError('Failed to load flights. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchParams: SearchParams) => {
    // If no search parameters, show all flights with current filters
    if (!searchParams.flightNumber && !searchParams.origin && !searchParams.destination) {
      applyFilters(flights, filters);
      return;
    }

    const results = flights.filter(flight => {
      if (searchParams.flightNumber) {
        return flight.flightNumber.toLowerCase() === searchParams.flightNumber.toLowerCase();
      }
      if (searchParams.origin && searchParams.destination) {
        return (
          flight.origin.code.toLowerCase() === searchParams.origin.toLowerCase() &&
          flight.destination.code.toLowerCase() === searchParams.destination.toLowerCase()
        );
      }
      return false;
    });
    applyFilters(results, filters);
  };

    const applyFilters = (flightsToFilter: Flight[], filtersToUse?: FilterState) => {
      const activeFilters = filtersToUse ?? filters;
      let filtered = flightsToFilter;

      // Apply status filter (normalize)
      if (activeFilters.status !== 'all') {
        const statusSearch = activeFilters.status.toLowerCase();
        filtered = filtered.filter(flight => flight.status.toLowerCase() === statusSearch);
      }

      // Apply airline filter (substring, case-insensitive)
      if (activeFilters.airline && activeFilters.airline.trim() !== '') {
        const airlineSearch = activeFilters.airline.toLowerCase().trim();
        filtered = filtered.filter(flight => flight.airline.toLowerCase().includes(airlineSearch));
      }

      // Apply time range filter
      const now = new Date();
      if (activeFilters.timeRange !== 'all') {
        filtered = filtered.filter(flight => {
          const departureTime = new Date(flight.departure.scheduled);
          switch (activeFilters.timeRange) {
            case 'today':
              return departureTime.toDateString() === now.toDateString();
            case '24h': {
              const next24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);
              return departureTime >= now && departureTime <= next24h;
            }
            case 'week': {
              const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
              return departureTime >= now && departureTime <= nextWeek;
            }
            default:
              return true;
          }
        });
      }

      setFilteredFlights(filtered);
    };

    const handleFilterChange = (newFilters: FilterState) => {
      setFilters(newFilters);
      // apply new filters immediately to avoid stale-state behavior
      applyFilters(flights, newFilters);
    };
  const handleViewDetails = (flight: Flight) => {
    setSelectedFlight(flight);
  };

  const handleCloseDetails = () => {
    setSelectedFlight(null);
  };

  const handleToggleWatchlist = (flight: Flight) => {
    if (isInWatchlist(flight.id)) {
      removeFlight(flight.id);
    } else {
      addFlight(flight);
    }
  };

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <video
        className={`fixed inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
          videoLoaded ? 'opacity-70 dark:opacity-40' : 'opacity-0'
        }`}
        autoPlay
        loop
        muted
        playsInline
        onLoadedData={() => setVideoLoaded(true)}
      >
        <source src="/video-background/142647-780599383_large.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/20 dark:bg-black/40 z-[1]"></div>
      <div className="relative z-[2] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Header />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <div className="bg-white/80 dark:bg-gray-800/80 shadow-lg backdrop-blur-sm rounded-lg p-6 transition-colors duration-200">
                <SearchForm onSearch={handleSearch} isLoading={loading} />
              </div>
              {!loading && (
                <div className="bg-white/80 dark:bg-gray-800/80 shadow-lg backdrop-blur-sm rounded-lg p-6 transition-colors duration-200">
                  <FilterControls onFilterChange={handleFilterChange} />
                </div>
              )}
            </div>

            <div className="mt-6">
              {loading ? (
                <LoadingSpinner />
              ) : (
                <div className="bg-white/80 dark:bg-gray-800/80 shadow-lg backdrop-blur-sm rounded-lg transition-colors duration-200">
                  <FlightList
                    flights={filteredFlights}
                    onViewDetails={handleViewDetails}
                    onToggleWatchlist={handleToggleWatchlist}
                    isInWatchlist={isInWatchlist}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white/80 dark:bg-gray-800/80 shadow-lg backdrop-blur-sm rounded-lg p-6 transition-colors duration-200">
              <Watchlist
                flights={watchlist}
                onRemove={removeFlight}
                onViewDetails={handleViewDetails}
              />
            </div>
          </div>
        </div>

        {selectedFlight && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white/90 dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full transition-colors duration-200">
              <FlightDetails
                flight={selectedFlight}
                onClose={handleCloseDetails}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;