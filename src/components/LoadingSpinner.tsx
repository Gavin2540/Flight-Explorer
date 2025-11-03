import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div 
        className={`
          animate-spin rounded-full
          border-blue-500 border-t-transparent border-l-transparent
          dark:border-blue-400 dark:border-t-transparent dark:border-l-transparent
          ${sizeClasses[size]}
        `}
      ></div>
    </div>
  );
};

export default LoadingSpinner;