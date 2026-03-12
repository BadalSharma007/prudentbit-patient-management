'use client';

import React, { memo, useCallback, useRef, useEffect, useState } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  X, 
  ChevronDown,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  RotateCcw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { MEDICAL_ISSUES, SORT_OPTIONS, AGE_RANGE } from '@/lib/constants';
import type { SortField, SortOrder } from '@/types';

interface FilterState {
  search: string;
  medicalIssue: string;
  minAge: string;
  maxAge: string;
  sortBy: SortField;
  sortOrder: SortOrder;
}

interface SearchAndFilterProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
  onReset: () => void;
  totalResults: number;
  isLoading?: boolean;
}

/**
 * SearchAndFilter Component
 * 
 * Comprehensive search and filter interface for patient data.
 * 
 * Features:
 * - Real-time search with debouncing (handled by parent)
 * - Medical issue filter dropdown
 * - Age range filters
 * - Sort controls with direction toggle
 * - Active filter indicators
 * - One-click filter reset
 */
function SearchAndFilterComponent({
  filters,
  onFilterChange,
  onReset,
  totalResults,
  isLoading = false,
}: SearchAndFilterProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Count active filters (excluding search)
  const activeFilterCount = [
    filters.medicalIssue,
    filters.minAge,
    filters.maxAge,
    filters.sortBy !== 'patient_id' ? filters.sortBy : '',
    filters.sortOrder !== 'asc' ? filters.sortOrder : '',
  ].filter(Boolean).length;

  // Close filter panel on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle sort toggle
  const handleSortToggle = useCallback(() => {
    onFilterChange('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc');
  }, [filters.sortOrder, onFilterChange]);

  // Clear search
  const handleClearSearch = useCallback(() => {
    onFilterChange('search', '');
  }, [onFilterChange]);

  return (
    <div className="space-y-4">
      {/* Main Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className={cn(
              'w-5 h-5 transition-colors duration-200',
              filters.search ? 'text-blue-500' : 'text-gray-400'
            )} />
          </div>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Search by name, email, or phone..."
            className={cn(
              'w-full pl-12 pr-10 py-3 rounded-xl',
              'bg-white border border-gray-200',
              'text-gray-900 placeholder-gray-400',
              'focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400',
              'transition-all duration-200',
              isLoading && 'opacity-70'
            )}
            aria-label="Search patients"
          />
          {filters.search && (
            <button
              onClick={handleClearSearch}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Filter Toggle Button */}
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className={cn(
            'flex items-center justify-center gap-2 px-5 py-3 rounded-xl',
            'font-medium text-sm transition-all duration-200',
            isFilterOpen
              ? 'bg-blue-500 text-white shadow-lg shadow-blue-200'
              : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50',
            activeFilterCount > 0 && !isFilterOpen && 'border-blue-300 bg-blue-50 text-blue-700'
          )}
          aria-expanded={isFilterOpen}
          aria-controls="filter-panel"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className={cn(
              'flex items-center justify-center w-5 h-5 rounded-full text-xs font-semibold',
              isFilterOpen ? 'bg-white/20 text-white' : 'bg-blue-500 text-white'
            )}>
              {activeFilterCount}
            </span>
          )}
          <ChevronDown className={cn(
            'w-4 h-4 transition-transform duration-200',
            isFilterOpen && 'rotate-180'
          )} />
        </button>
      </div>

      {/* Filter Panel */}
      <div
        ref={filterRef}
        id="filter-panel"
        className={cn(
          'overflow-hidden transition-all duration-300 ease-out',
          isFilterOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Medical Issue Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Medical Issue
              </label>
              <select
                value={filters.medicalIssue}
                onChange={(e) => onFilterChange('medicalIssue', e.target.value)}
                className={cn(
                  'w-full px-4 py-2.5 rounded-lg',
                  'bg-gray-50 border border-gray-200',
                  'text-gray-900 text-sm',
                  'focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400',
                  'transition-all duration-200',
                  'appearance-none cursor-pointer'
                )}
              >
                <option value="">All Issues</option>
                {MEDICAL_ISSUES.map((issue) => (
                  <option key={issue} value={issue}>
                    {issue.charAt(0).toUpperCase() + issue.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Age Range Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Age Range
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={filters.minAge}
                  onChange={(e) => onFilterChange('minAge', e.target.value)}
                  placeholder="Min"
                  min={AGE_RANGE.MIN}
                  max={AGE_RANGE.MAX}
                  className={cn(
                    'w-full px-3 py-2.5 rounded-lg',
                    'bg-gray-50 border border-gray-200',
                    'text-gray-900 text-sm',
                    'focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400',
                    'transition-all duration-200'
                  )}
                />
                <span className="text-gray-400">-</span>
                <input
                  type="number"
                  value={filters.maxAge}
                  onChange={(e) => onFilterChange('maxAge', e.target.value)}
                  placeholder="Max"
                  min={AGE_RANGE.MIN}
                  max={AGE_RANGE.MAX}
                  className={cn(
                    'w-full px-3 py-2.5 rounded-lg',
                    'bg-gray-50 border border-gray-200',
                    'text-gray-900 text-sm',
                    'focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400',
                    'transition-all duration-200'
                  )}
                />
              </div>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort By
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => onFilterChange('sortBy', e.target.value)}
                className={cn(
                  'w-full px-4 py-2.5 rounded-lg',
                  'bg-gray-50 border border-gray-200',
                  'text-gray-900 text-sm',
                  'focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400',
                  'transition-all duration-200',
                  'appearance-none cursor-pointer'
                )}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Order
              </label>
              <button
                onClick={handleSortToggle}
                className={cn(
                  'w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg',
                  'bg-gray-50 border border-gray-200',
                  'text-gray-700 text-sm font-medium',
                  'hover:bg-gray-100 hover:border-gray-300',
                  'focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400',
                  'transition-all duration-200'
                )}
              >
                {filters.sortOrder === 'asc' ? (
                  <>
                    <ArrowUp className="w-4 h-4" />
                    Ascending
                  </>
                ) : (
                  <>
                    <ArrowDown className="w-4 h-4" />
                    Descending
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  Loading...
                </span>
              ) : (
                <>
                  <span className="font-semibold text-gray-900">{totalResults.toLocaleString()}</span>
                  {' '}patient{totalResults !== 1 ? 's' : ''} found
                </>
              )}
            </p>
            <button
              onClick={onReset}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg',
                'text-sm font-medium text-gray-600',
                'hover:bg-gray-100 hover:text-gray-800',
                'transition-all duration-200',
                activeFilterCount === 0 && 'opacity-50 cursor-not-allowed'
              )}
              disabled={activeFilterCount === 0 && !filters.search}
            >
              <RotateCcw className="w-4 h-4" />
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Active Filters Pills */}
      {(activeFilterCount > 0 || filters.search) && !isFilterOpen && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-500">Active filters:</span>
          
          {filters.search && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">
              Search: &quot;{filters.search}&quot;
              <button
                onClick={handleClearSearch}
                className="hover:text-blue-900"
                aria-label="Remove search filter"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          )}
          
          {filters.medicalIssue && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-50 text-purple-700 text-sm font-medium">
              Issue: {filters.medicalIssue}
              <button
                onClick={() => onFilterChange('medicalIssue', '')}
                className="hover:text-purple-900"
                aria-label="Remove medical issue filter"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          )}
          
          {(filters.minAge || filters.maxAge) && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-sm font-medium">
              Age: {filters.minAge || '0'} - {filters.maxAge || '∞'}
              <button
                onClick={() => {
                  onFilterChange('minAge', '');
                  onFilterChange('maxAge', '');
                }}
                className="hover:text-amber-900"
                aria-label="Remove age filter"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          )}

          {filters.sortBy !== 'patient_id' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium">
              Sort: {SORT_OPTIONS.find(o => o.value === filters.sortBy)?.label} ({filters.sortOrder})
              <button
                onClick={() => {
                  onFilterChange('sortBy', 'patient_id');
                  onFilterChange('sortOrder', 'asc');
                }}
                className="hover:text-emerald-900"
                aria-label="Remove sort filter"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export const SearchAndFilter = memo(SearchAndFilterComponent);
SearchAndFilter.displayName = 'SearchAndFilter';
