'use client';

import React, { memo, useState } from 'react';
import Image from 'next/image';
import { Mail, Phone, MapPin, ChevronRight, MoreHorizontal } from 'lucide-react';
import type { Patient } from '@/types';
import { cn, getInitials, getAvatarColor, getMedicalIssueColor, formatPhoneNumber, capitalizeWords } from '@/lib/utils';

interface PatientRowProps {
  patient: Patient;
  className?: string;
  index?: number;
}

/**
 * PatientRow Component
 * 
 * Displays patient information in a horizontal row layout optimized for
 * table/list views. Provides a compact yet comprehensive view of patient data.
 * 
 * Features:
 * - Alternating row backgrounds
 * - Hover state with action indicators
 * - Responsive layout that adapts to container width
 * - Graceful handling of missing data
 */
function PatientRowComponent({ patient, className, index = 0 }: PatientRowProps) {
  const [imageError, setImageError] = useState(false);
  const contact = patient.contact[0] || {};
  const hasPhoto = patient.photo_url && !patient.photo_url.includes('null') && !imageError;
  const initials = getInitials(patient.patient_name);
  const avatarColor = getAvatarColor(patient.patient_name);
  const issueColor = getMedicalIssueColor(patient.medical_issue);
  const isEven = index % 2 === 0;

  return (
    <article
      className={cn(
        'group relative flex items-center gap-4 p-4 rounded-xl',
        'border border-transparent',
        'transition-all duration-200 ease-out',
        isEven ? 'bg-white' : 'bg-gray-50/50',
        'hover:bg-blue-50/50 hover:border-blue-100',
        'hover:shadow-md hover:shadow-blue-100/30',
        className
      )}
      aria-label={`Patient row for ${patient.patient_name}`}
    >
      {/* Left indicator bar */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-gradient-to-b from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

      {/* Avatar */}
      <div className="relative flex-shrink-0">
        {hasPhoto ? (
          <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-gray-100 group-hover:ring-blue-200 transition-all duration-200">
            <Image
              src={patient.photo_url!}
              alt={`Photo of ${patient.patient_name}`}
              fill
              className="object-cover"
              sizes="48px"
              onError={() => setImageError(true)}
            />
          </div>
        ) : (
          <div 
            className={cn(
              'w-12 h-12 rounded-full flex items-center justify-center',
              'text-white font-semibold text-sm',
              'ring-2 ring-white shadow-sm',
              'group-hover:ring-blue-200 transition-all duration-200',
              avatarColor
            )}
          >
            {initials}
          </div>
        )}
      </div>

      {/* Patient Info - Name & ID */}
      <div className="flex-shrink-0 w-48 min-w-0">
        <h3 className="font-semibold text-gray-900 text-sm truncate group-hover:text-blue-600 transition-colors duration-200">
          {patient.patient_name}
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">
          ID: #{patient.patient_id.toString().padStart(4, '0')}
        </p>
      </div>

      {/* Age */}
      <div className="flex-shrink-0 w-20 text-center">
        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-gray-100 group-hover:bg-white text-sm font-medium text-gray-700 transition-colors duration-200">
          {patient.age} yrs
        </span>
      </div>

      {/* Medical Issue */}
      <div className="flex-shrink-0 w-36">
        <span 
          className={cn(
            'inline-flex items-center px-2.5 py-1 rounded-full',
            'text-xs font-medium border',
            issueColor
          )}
        >
          {capitalizeWords(patient.medical_issue)}
        </span>
      </div>

      {/* Contact - Email */}
      <div className="flex-1 min-w-0 hidden lg:flex items-center gap-2">
        <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <span className={cn(
          'text-sm truncate',
          contact.email ? 'text-gray-600' : 'text-gray-400'
        )}>
          {contact.email || 'N/A'}
        </span>
      </div>

      {/* Contact - Phone */}
      <div className="flex-shrink-0 w-36 hidden md:flex items-center gap-2">
        <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
        <span className={cn(
          'text-sm',
          contact.number ? 'text-gray-600' : 'text-gray-400'
        )}>
          {contact.number ? formatPhoneNumber(contact.number) : 'N/A'}
        </span>
      </div>

      {/* Actions */}
      <div className="flex-shrink-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button 
          className="p-2 rounded-lg hover:bg-white text-gray-400 hover:text-gray-600 transition-colors duration-200"
          aria-label="More options"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
        <button 
          className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors duration-200"
          aria-label={`View details for ${patient.patient_name}`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}

// Memoize to prevent unnecessary re-renders
export const PatientRow = memo(PatientRowComponent);
PatientRow.displayName = 'PatientRow';
