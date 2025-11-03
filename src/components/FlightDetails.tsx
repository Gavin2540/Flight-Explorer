import { FlightDetailsProps } from '../types/flight';
import { formatDateTime } from '../utils/validation';

const FlightDetails = ({ flight, onClose }: FlightDetailsProps) => {
  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Flight Details
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-400 transition-colors"
            >
              <span className="sr-only">Close</span>
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-6">
            {/* Flight Info */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Flight Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Flight Number</p>
                  <p className="font-medium text-gray-900 dark:text-white">{flight.airline} {flight.flightNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Aircraft</p>
                  <p className="font-medium text-gray-900 dark:text-white">{flight.aircraft}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                  <p className="font-medium text-gray-900 dark:text-white">{flight.status}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Duration</p>
                  <p className="font-medium text-gray-900 dark:text-white">{flight.duration}</p>
                </div>
              </div>
            </div>

            {/* Departure Details */}
            <div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Departure</h3>
              <div className="space-y-2">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Airport</p>
                  <p className="font-medium text-gray-900 dark:text-white">{flight.origin.name} ({flight.origin.code})</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{flight.origin.city}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Scheduled Time</p>
                    <p className="font-medium text-gray-900 dark:text-white">{formatDateTime(flight.departure.scheduled)}</p>
                  </div>
                  {flight.departure.actual && (
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Actual Time</p>
                      <p className="font-medium text-gray-900 dark:text-white">{formatDateTime(flight.departure.actual)}</p>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Terminal</p>
                    <p className="font-medium text-gray-900 dark:text-white">{flight.departure.terminal}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Gate</p>
                    <p className="font-medium text-gray-900 dark:text-white">{flight.departure.gate}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Arrival Details */}
            <div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Arrival</h3>
              <div className="space-y-2">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Airport</p>
                  <p className="font-medium text-gray-900 dark:text-white">{flight.destination.name} ({flight.destination.code})</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{flight.destination.city}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Scheduled Time</p>
                    <p className="font-medium text-gray-900 dark:text-white">{formatDateTime(flight.arrival.scheduled)}</p>
                  </div>
                  {flight.arrival.estimated && (
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Estimated Time</p>
                      <p className="font-medium text-gray-900 dark:text-white">{formatDateTime(flight.arrival.estimated)}</p>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Terminal</p>
                    <p className="font-medium text-gray-900 dark:text-white">{flight.arrival.terminal}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Gate</p>
                    <p className="font-medium text-gray-900 dark:text-white">{flight.arrival.gate}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Delay Information */}
            {flight.delay && (
              <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-100 dark:border-yellow-900/50 rounded p-4">
                <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">Delay Information</h3>
                <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                  Flight is delayed by {flight.delay} minutes
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetails;