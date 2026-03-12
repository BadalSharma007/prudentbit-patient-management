'use client';

import React, { memo } from 'react';
import { AlertCircle, RefreshCw, SearchX } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: 'search' | 'error' | 'empty';
  onRetry?: () => void;
  isFiltered?: boolean;
  onClearFilters?: () => void;
}

/**
 * EmptyState Component
 * 
 * Displays a friendly message when no data is available.
 * Supports different states: empty, filtered empty, and error.
 */
function EmptyStateComponent({
  title = 'No patients found',
  description = 'Try adjusting your search or filter criteria.',
  icon = 'search',
  onRetry,
  isFiltered = false,
  onClearFilters,
}: EmptyStateProps) {
  const IconComponent = {
    search: SearchX,
    error: AlertCircle,
    empty: SearchX,
  }[icon];

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className={cn(
        'w-20 h-20 rounded-2xl flex items-center justify-center mb-6',
        icon === 'error' 
          ? 'bg-red-50' 
          : 'bg-gray-100'
      )}>
        <IconComponent className={cn(
          'w-10 h-10',
          icon === 'error' 
            ? 'text-red-400' 
            : 'text-gray-400'
        )} />
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
        {title}
      </h3>
      
      <p className="text-gray-500 text-center max-w-md mb-6">
        {description}
      </p>

      <div className="flex items-center gap-3">
        {isFiltered && onClearFilters && (
          <button
            onClick={onClearFilters}
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl',
              'bg-gray-100 text-gray-700 font-medium text-sm',
              'hover:bg-gray-200',
              'transition-all duration-200'
            )}
          >
            Clear Filters
          </button>
        )}
        
        {onRetry && (
          <button
            onClick={onRetry}
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl',
              'bg-blue-500 text-white font-medium text-sm',
              'hover:bg-blue-600 shadow-lg shadow-blue-200',
              'transition-all duration-200'
            )}
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}

export const EmptyState = memo(EmptyStateComponent);
EmptyState.displayName = 'EmptyState';
