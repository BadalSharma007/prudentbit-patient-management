'use client';

import React, { memo } from 'react';
import { LayoutGrid, List, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ViewMode } from '@/types';

interface ViewToggleProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onRefresh?: () => void;
  isLoading?: boolean;
}

/**
 * ViewToggle Component
 * 
 * Toggle between card and row views with a refresh button.
 * Uses a pill-style design with smooth animations.
 */
function ViewToggleComponent({ 
  viewMode, 
  onViewModeChange, 
  onRefresh,
  isLoading = false 
}: ViewToggleProps) {
  return (
    <div className="flex items-center gap-3">
      {/* Refresh Button */}
      {onRefresh && (
        <button
          onClick={onRefresh}
          disabled={isLoading}
          className={cn(
            'p-2.5 rounded-xl',
            'bg-white border border-gray-200',
            'text-gray-600 hover:text-gray-900',
            'hover:border-gray-300 hover:bg-gray-50',
            'focus:outline-none focus:ring-2 focus:ring-blue-500/20',
            'transition-all duration-200',
            isLoading && 'opacity-50 cursor-not-allowed'
          )}
          aria-label="Refresh data"
        >
          <RefreshCw className={cn(
            'w-4 h-4',
            isLoading && 'animate-spin'
          )} />
        </button>
      )}

      {/* View Mode Toggle */}
      <div className="inline-flex p-1 rounded-xl bg-gray-100 border border-gray-200">
        <button
          onClick={() => onViewModeChange('card')}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg',
            'text-sm font-medium',
            'transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-blue-500/20',
            viewMode === 'card'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          )}
          aria-label="Card view"
          aria-pressed={viewMode === 'card'}
        >
          <LayoutGrid className="w-4 h-4" />
          <span className="hidden sm:inline">Cards</span>
        </button>
        <button
          onClick={() => onViewModeChange('row')}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg',
            'text-sm font-medium',
            'transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-blue-500/20',
            viewMode === 'row'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          )}
          aria-label="List view"
          aria-pressed={viewMode === 'row'}
        >
          <List className="w-4 h-4" />
          <span className="hidden sm:inline">List</span>
        </button>
      </div>
    </div>
  );
}

export const ViewToggle = memo(ViewToggleComponent);
ViewToggle.displayName = 'ViewToggle';
