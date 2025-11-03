import axios from 'axios';
import type { FlightResponse, Flight } from '../types/flight';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const fetchFlights = async (): Promise<Flight[]> => {
  try {
    const response = await api.get<FlightResponse>('/api/flights');
    return response.data.flights;
  } catch (error) {
    console.error('Error fetching flights:', error);
    // Return mock data as fallback
    return MOCK_FLIGHTS;
  }
};

// Mock data for fallback and testing
export const MOCK_FLIGHTS: Flight[] = [
  {
    id: "AA123-20241031",
    flightNumber: "AA123",
    airline: "American Airlines",
    origin: {
      code: "JFK",
      name: "John F. Kennedy International",
      city: "New York"
    },
    destination: {
      code: "LAX",
      name: "Los Angeles International",
      city: "Los Angeles"
    },
    departure: {
      scheduled: "2024-10-31T08:00:00Z",
      actual: "2024-10-31T08:15:00Z",
      terminal: "8",
      gate: "23"
    },
    arrival: {
      scheduled: "2024-10-31T11:30:00Z",
      estimated: "2024-10-31T11:45:00Z",
      terminal: "4",
      gate: "42"
    },
    status: "Delayed",
    aircraft: "Boeing 737-800",
    duration: "5h 30m",
    delay: 15
  }
];