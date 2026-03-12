'use client';

import { useState, useEffect, useCallback, useMemo, useTransition } from 'react';
import type { 
  Patient, 
  PatientsResponse, 
  ViewMode, 
  SortField, 
  SortOrder,
  PatientQueryParams 
} from '@/types';
import { API_ENDPOINTS, PAGINATION, DEBOUNCE, STORAGE_KEYS } from '@/lib/constants';
import { buildQueryString, debounce } from '@/lib/utils';

/**
 * Filter state interface
 */
interface FilterState {
  search: string;
  medicalIssue: string;
  minAge: string;
  maxAge: string;
  sortBy: SortField;
  sortOrder: SortOrder;
}

/**
 * Hook return type
 */
interface UsePatientDataReturn {
  // Data
  patients: Patient[];
  totalPatients: number;
  totalPages: number;
  
  // State
  isLoading: boolean;
  isPending: boolean;
  error: string | null;
  
  // Pagination
  currentPage: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  
  // View
  viewMode: ViewMode;
  
  // Filters
  filters: FilterState;
  
  // Actions
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (limit: number) => void;
  setViewMode: (mode: ViewMode) => void;
  updateFilter: (key: keyof FilterState, value: string) => void;
  resetFilters: () => void;
  refresh: () => void;
}

/**
 * Initial filter state
 */
const initialFilters: FilterState = {
  search: '',
  medicalIssue: '',
  minAge: '',
  maxAge: '',
  sortBy: 'patient_id',
  sortOrder: 'asc',
};

/**
 * Custom hook for managing patient data with filtering, sorting, and pagination
 * 
 * This hook encapsulates all the logic for fetching and managing patient data,
 * providing a clean interface for components to consume.
 * 
 * Features:
 * - Server-side pagination
 * - Debounced search
 * - Multiple filter options
 * - Persistent view preferences
 * - Loading and error states
 */
export function usePatientData(): UsePatientDataReturn {
  // ============= State Management =============
  
  // Core data state
  const [patients, setPatients] = useState<Patient[]>([]);
  const [totalPatients, setTotalPatients] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPrevPage, setHasPrevPage] = useState(false);
  
  // UI state
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(PAGINATION.DEFAULT_PAGE);
  const [itemsPerPage, setItemsPerPage] = useState<number>(PAGINATION.DEFAULT_LIMIT);
  
  // View state
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  
  // Filter state
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // ============= Effects =============

  // Load persisted preferences on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedViewMode = localStorage.getItem(STORAGE_KEYS.VIEW_MODE) as ViewMode;
      const savedLimit = localStorage.getItem(STORAGE_KEYS.ITEMS_PER_PAGE);
      
      if (savedViewMode && ['card', 'row'].includes(savedViewMode)) {
        setViewMode(savedViewMode);
      }
      if (savedLimit) {
        const parsed = parseInt(savedLimit, 10);
        if (PAGINATION.AVAILABLE_LIMITS.includes(parsed as typeof PAGINATION.AVAILABLE_LIMITS[number])) {
          setItemsPerPage(parsed);
        }
      }
    }
  }, []);

  // Debounced search handler
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSetSearch = useCallback(
    debounce((value: string) => {
      setDebouncedSearch(value);
      setCurrentPage(1); // Reset to first page on search
    }, DEBOUNCE.SEARCH),
    []
  );

  // Update debounced search when filter changes
  useEffect(() => {
    debouncedSetSearch(filters.search);
  }, [filters.search, debouncedSetSearch]);

  // Fetch data when dependencies change
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const params: PatientQueryParams = {
          page: currentPage,
          limit: itemsPerPage,
          search: debouncedSearch || undefined,
          medicalIssue: filters.medicalIssue || undefined,
          minAge: filters.minAge ? parseInt(filters.minAge, 10) : undefined,
          maxAge: filters.maxAge ? parseInt(filters.maxAge, 10) : undefined,
          sortBy: filters.sortBy,
          sortOrder: filters.sortOrder,
        };

        const queryString = buildQueryString(params as unknown as Record<string, unknown>);
        const response = await fetch(`${API_ENDPOINTS.PATIENTS}?${queryString}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data: PatientsResponse = await response.json();
        
        startTransition(() => {
          setPatients(data.data);
          setTotalPatients(data.pagination.total);
          setTotalPages(data.pagination.totalPages);
          setHasNextPage(data.pagination.hasNextPage);
          setHasPrevPage(data.pagination.hasPrevPage);
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch patients';
        setError(message);
        setPatients([]);
        setTotalPatients(0);
        setTotalPages(0);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [currentPage, itemsPerPage, debouncedSearch, filters.medicalIssue, filters.minAge, filters.maxAge, filters.sortBy, filters.sortOrder]);

  // ============= Actions =============

  const handleSetViewMode = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.VIEW_MODE, mode);
    }
  }, []);

  const handleSetItemsPerPage = useCallback((limit: number) => {
    setItemsPerPage(limit);
    setCurrentPage(1); // Reset to first page when changing limit
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.ITEMS_PER_PAGE, String(limit));
    }
  }, []);

  const updateFilter = useCallback((key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    
    // Reset page for all filter changes except search (handled by debounce)
    if (key !== 'search') {
      setCurrentPage(1);
    }
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
    setDebouncedSearch('');
    setCurrentPage(1);
  }, []);

  const refresh = useCallback(() => {
    // Trigger a re-fetch by updating a dependency
    setCurrentPage(prev => prev);
  }, []);

  // ============= Return =============

  return useMemo(() => ({
    // Data
    patients,
    totalPatients,
    totalPages,
    
    // State
    isLoading,
    isPending,
    error,
    
    // Pagination
    currentPage,
    itemsPerPage,
    hasNextPage,
    hasPrevPage,
    
    // View
    viewMode,
    
    // Filters
    filters,
    
    // Actions
    setCurrentPage,
    setItemsPerPage: handleSetItemsPerPage,
    setViewMode: handleSetViewMode,
    updateFilter,
    resetFilters,
    refresh,
  }), [
    patients,
    totalPatients,
    totalPages,
    isLoading,
    isPending,
    error,
    currentPage,
    itemsPerPage,
    hasNextPage,
    hasPrevPage,
    viewMode,
    filters,
    handleSetItemsPerPage,
    handleSetViewMode,
    updateFilter,
    resetFilters,
    refresh,
  ]);
}
