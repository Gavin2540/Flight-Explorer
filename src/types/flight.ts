export interface Airport {
  code: string;
  name: string;
  city: string;
}

export interface TimeInfo {
  scheduled: string;
  actual?: string;
  estimated?: string;
  terminal: string;
  gate: string;
}

export type FlightStatus = 'On Time' | 'Delayed' | 'Cancelled' | 'Landed' | 'In Air';

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  origin: Airport;
  destination: Airport;
  departure: TimeInfo;
  arrival: TimeInfo;
  status: FlightStatus;
  aircraft: string;
  duration: string;
  delay?: number;
}

export interface FlightResponse {
  flights: Flight[];
}

// Additional types for component props
export interface SearchFormProps {
  onSearch: (searchParams: SearchParams) => void;
  isLoading: boolean;
}

export interface SearchParams {
  flightNumber?: string;
  origin?: string;
  destination?: string;
}

export interface FlightCardProps {
  flight: Flight;
  onViewDetails: (flight: Flight) => void;
  onToggleWatchlist: (flight: Flight) => void;
  isInWatchlist: (id: string) => boolean;
}

export interface FlightDetailsProps {
  flight: Flight;
  onClose: () => void;
}

export interface ErrorMessageProps {
  message: string;
}