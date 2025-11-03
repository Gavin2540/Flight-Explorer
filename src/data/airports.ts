// Top 50 busiest airports by passenger traffic
export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

export const TOP_AIRPORTS: Airport[] = [
  { code: 'ATL', name: 'Hartsfield-Jackson', city: 'Atlanta', country: 'USA' },
  { code: 'PEK', name: 'Capital', city: 'Beijing', country: 'China' },
  { code: 'LAX', name: 'Los Angeles', city: 'Los Angeles', country: 'USA' },
  { code: 'DXB', name: 'Dubai', city: 'Dubai', country: 'UAE' },
  { code: 'HND', name: 'Haneda', city: 'Tokyo', country: 'Japan' },
  { code: 'ORD', name: "O'Hare", city: 'Chicago', country: 'USA' },
  { code: 'LHR', name: 'Heathrow', city: 'London', country: 'UK' },
  { code: 'PVG', name: 'Pudong', city: 'Shanghai', country: 'China' },
  { code: 'CDG', name: 'Charles de Gaulle', city: 'Paris', country: 'France' },
  { code: 'DFW', name: 'Dallas/Fort Worth', city: 'Dallas', country: 'USA' },
  { code: 'AMS', name: 'Schiphol', city: 'Amsterdam', country: 'Netherlands' },
  { code: 'HKG', name: 'Hong Kong', city: 'Hong Kong', country: 'China' },
  { code: 'ICN', name: 'Incheon', city: 'Seoul', country: 'South Korea' },
  { code: 'FRA', name: 'Frankfurt', city: 'Frankfurt', country: 'Germany' },
  { code: 'DEN', name: 'Denver', city: 'Denver', country: 'USA' },
  { code: 'SIN', name: 'Changi', city: 'Singapore', country: 'Singapore' },
  { code: 'BKK', name: 'Suvarnabhumi', city: 'Bangkok', country: 'Thailand' },
  { code: 'JFK', name: 'John F. Kennedy', city: 'New York', country: 'USA' },
  { code: 'KUL', name: 'Kuala Lumpur', city: 'Kuala Lumpur', country: 'Malaysia' },
  { code: 'MAD', name: 'Adolfo Suárez', city: 'Madrid', country: 'Spain' },
  { code: 'SFO', name: 'San Francisco', city: 'San Francisco', country: 'USA' },
  { code: 'FCO', name: 'Leonardo da Vinci', city: 'Rome', country: 'Italy' },
  { code: 'SEA', name: 'Seattle-Tacoma', city: 'Seattle', country: 'USA' },
  { code: 'MIA', name: 'Miami', city: 'Miami', country: 'USA' },
  { code: 'LAS', name: 'McCarran', city: 'Las Vegas', country: 'USA' }
];