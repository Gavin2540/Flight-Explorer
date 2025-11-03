import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

export const validateFlightNumber = (flightNumber: string): boolean => {
  // Flight numbers typically consist of 2-3 letters followed by 1-4 numbers
  const flightNumberRegex = /^[A-Z]{2,3}\d{1,4}$/;
  return flightNumberRegex.test(flightNumber.toUpperCase());
};

export const validateAirportCode = (code: string): boolean => {
  // IATA airport codes are exactly 3 uppercase letters
  const airportCodeRegex = /^[A-Z]{3}$/;
  return airportCodeRegex.test(code.toUpperCase());
};

export const formatDateTime = (isoString: string): string => {
  return dayjs(isoString).utc().format('MMM D, YYYY HH:mm [UTC]');
};

export const calculateDelay = (scheduled: string, actual?: string): number => {
  if (!actual) return 0;
  return dayjs(actual).diff(dayjs(scheduled), 'minute');
};

export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};