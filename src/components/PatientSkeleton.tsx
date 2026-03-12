'use client';

import React, { memo } from 'react';

interface PatientCardSkeletonProps {
  count?: number;
}

/**
 * PatientCardSkeleton Component
 * 
 * Loading placeholder for PatientCard with animated pulse effect.
 * Provides a smooth visual transition while data is being fetched.
 */
function PatientCardSkeletonComponent({ count = 1 }: PatientCardSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse"
          aria-hidden="true"
        >
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-gray-200" />
            <div className="flex-1 space-y-2">
              <div className="h-5 bg-gray-200 rounded-lg w-3/4" />
              <div className="h-4 bg-gray-100 rounded w-1/2" />
            </div>
          </div>

          {/* Badge */}
          <div className="mb-4">
            <div className="h-7 bg-gray-100 rounded-full w-28" />
          </div>

          {/* Contact info */}
          <div className="space-y-3 pt-3 border-t border-gray-50">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gray-100" />
              <div className="h-4 bg-gray-100 rounded flex-1" />
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gray-100" />
              <div className="h-4 bg-gray-100 rounded w-32" />
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gray-100" />
              <div className="h-4 bg-gray-100 rounded w-48" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

interface PatientRowSkeletonProps {
  count?: number;
}

/**
 * PatientRowSkeleton Component
 * 
 * Loading placeholder for PatientRow with animated pulse effect.
 */
function PatientRowSkeletonComponent({ count = 1 }: PatientRowSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`flex items-center gap-4 p-4 rounded-xl animate-pulse ${
            index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
          }`}
          aria-hidden="true"
        >
          <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0" />
          <div className="flex-shrink-0 w-48 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-3 bg-gray-100 rounded w-1/2" />
          </div>
          <div className="flex-shrink-0 w-20">
            <div className="h-7 bg-gray-100 rounded-md w-full" />
          </div>
          <div className="flex-shrink-0 w-36">
            <div className="h-6 bg-gray-100 rounded-full w-24" />
          </div>
          <div className="flex-1 hidden lg:block">
            <div className="h-4 bg-gray-100 rounded w-48" />
          </div>
          <div className="flex-shrink-0 w-36 hidden md:block">
            <div className="h-4 bg-gray-100 rounded w-28" />
          </div>
        </div>
      ))}
    </>
  );
}

export const PatientCardSkeleton = memo(PatientCardSkeletonComponent);
PatientCardSkeleton.displayName = 'PatientCardSkeleton';

export const PatientRowSkeleton = memo(PatientRowSkeletonComponent);
PatientRowSkeleton.displayName = 'PatientRowSkeleton';
