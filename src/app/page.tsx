'use client';

import React, { Suspense } from 'react';
import {
  Header,
  PatientCard,
  PatientRow,
  PatientCardSkeleton,
  PatientRowSkeleton,
  SearchAndFilter,
  Pagination,
  ViewToggle,
  EmptyState,
  StatsCards,
} from '@/components';
import { usePatientData } from '@/hooks';
import { cn } from '@/lib/utils';

/**
 * PatientDashboard Component
 * 
 * Main dashboard component that orchestrates all the patient management
 * functionality including search, filter, sort, and display.
 */
function PatientDashboard() {
  const {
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
    setCurrentPage,
    setItemsPerPage,
    setViewMode,
    updateFilter,
    resetFilters,
    refresh,
  } = usePatientData();

  // Check if any filters are active
  const hasActiveFilters = Boolean(
    filters.search || 
    filters.medicalIssue || 
    filters.minAge || 
    filters.maxAge ||
    filters.sortBy !== 'patient_id'
  );

  // Loading state
  const showLoading = isLoading && !isPending;
  const showPending = isPending && !isLoading;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Patient Directory</h2>
          <p className="text-gray-500 mt-1">
            Manage and view patient information
          </p>
        </div>

        {/* Stats Cards */}
        <div className="mb-8">
          <StatsCards 
            patients={patients} 
            totalPatients={totalPatients}
            isLoading={showLoading}
          />
        </div>

        {/* Search and Filter Section */}
        <div className="mb-6">
          <SearchAndFilter
            filters={filters}
            onFilterChange={updateFilter}
            onReset={resetFilters}
            totalResults={totalPatients}
            isLoading={showLoading || showPending}
          />
        </div>

        {/* View Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-gray-500">
            {showLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                Loading patients...
              </span>
            ) : (
              <>
                Page <span className="font-semibold text-gray-900">{currentPage}</span> of{' '}
                <span className="font-semibold text-gray-900">{totalPages}</span>
              </>
            )}
          </div>
          <ViewToggle
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onRefresh={refresh}
            isLoading={showLoading}
          />
        </div>

        {/* Error State */}
        {error && (
          <EmptyState
            title="Something went wrong"
            description={error}
            icon="error"
            onRetry={refresh}
          />
        )}

        {/* Empty State */}
        {!error && !showLoading && patients.length === 0 && (
          <EmptyState
            title="No patients found"
            description={
              hasActiveFilters
                ? "No patients match your current filters. Try adjusting your search criteria."
                : "There are no patients in the database yet."
            }
            icon="search"
            isFiltered={hasActiveFilters}
            onClearFilters={resetFilters}
            onRetry={refresh}
          />
        )}

        {/* Patient Grid/List */}
        {!error && (showLoading || patients.length > 0) && (
          <div className={cn(
            'transition-opacity duration-300',
            showPending && 'opacity-50'
          )}>
            {viewMode === 'card' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {showLoading ? (
                  <PatientCardSkeleton count={itemsPerPage} />
                ) : (
                  patients.map((patient) => (
                    <PatientCard key={patient.patient_id} patient={patient} />
                  ))
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                {/* Table Header */}
                <div className="hidden md:flex items-center gap-4 px-4 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <div className="w-12 flex-shrink-0" /> {/* Avatar space */}
                  <div className="w-48 flex-shrink-0">Patient</div>
                  <div className="w-20 flex-shrink-0 text-center">Age</div>
                  <div className="w-36 flex-shrink-0">Condition</div>
                  <div className="flex-1 hidden lg:block">Email</div>
                  <div className="w-36 flex-shrink-0 hidden md:block">Phone</div>
                  <div className="w-20 flex-shrink-0" /> {/* Actions space */}
                </div>
                
                {/* Table Body */}
                <div className="divide-y divide-gray-50">
                  {showLoading ? (
                    <PatientRowSkeleton count={itemsPerPage} />
                  ) : (
                    patients.map((patient, index) => (
                      <PatientRow 
                        key={patient.patient_id} 
                        patient={patient} 
                        index={index}
                      />
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Pagination */}
        {!error && totalPages > 0 && (
          <div className="mt-8 border-t border-gray-100 pt-4">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalPatients}
              itemsPerPage={itemsPerPage}
              hasNextPage={hasNextPage}
              hasPrevPage={hasPrevPage}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={setItemsPerPage}
              isLoading={showLoading}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2026 PrudentBit Patient Management System. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-700 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gray-700 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-gray-700 transition-colors">
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/**
 * Main Page Component
 * 
 * Uses Suspense for loading states and wraps the dashboard
 * for better code splitting and loading experience.
 */
export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading Patient Dashboard...</p>
        </div>
      </div>
    }>
      <PatientDashboard />
    </Suspense>
  );
}
