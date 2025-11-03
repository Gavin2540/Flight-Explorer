import { FC } from 'react';

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const StatusBadge: FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const statusLower = status?.toLowerCase() || '';

  const getStatusColor = (s: string): string => {
    switch (s) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'active':
      case 'en-route':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'landed':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'delayed':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'cancelled':
      case 'canceled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const iconFor = (s: string) => {
    switch (s) {
      case 'scheduled':
        return '🗓️';
      case 'active':
      case 'en-route':
        return '✈️';
      case 'landed':
        return '🛬';
      case 'delayed':
        return '⏰';
      case 'cancelled':
      case 'canceled':
        return '❌';
      default:
        return 'ℹ️';
    }
  };

  const label = status
    .split(/\s+/)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ');

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium shadow-sm ${getStatusColor(statusLower)} ${className}`}>
      <span className="mr-2 text-xs leading-none">{iconFor(statusLower)}</span>
      <span>{label}</span>
    </span>
  );
};

export default StatusBadge;