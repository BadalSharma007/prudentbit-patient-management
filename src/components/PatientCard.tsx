'use client';

import React, { memo, useState } from 'react';
import Image from 'next/image';
import { Mail, Phone, MapPin, User, Calendar, Stethoscope } from 'lucide-react';
import type { Patient } from '@/types';
import { cn, getInitials, getAvatarColor, getMedicalIssueColor, formatPhoneNumber, capitalizeWords } from '@/lib/utils';

interface PatientCardProps {
  patient: Patient;
  className?: string;
}

/**
 * PatientCard Component
 * 
 * Displays patient information in a card layout with:
 * - Avatar with fallback to initials
 * - Patient name and age
 * - Medical issue badge with color coding
 * - Contact information (email, phone, address)
 * 
 * Features:
 * - Hover animations for interactivity
 * - Graceful handling of missing data
 * - Accessibility-friendly markup
 */
function PatientCardComponent({ patient, className }: PatientCardProps) {
  const [imageError, setImageError] = useState(false);
  const contact = patient.contact[0] || {};
  const hasPhoto = patient.photo_url && !patient.photo_url.includes('null') && !imageError;
  const initials = getInitials(patient.patient_name);
  const avatarColor = getAvatarColor(patient.patient_name);
  const issueColor = getMedicalIssueColor(patient.medical_issue);

  return (
    <article
      className={cn(
        'group relative bg-white rounded-2xl border border-gray-100',
        'shadow-sm hover:shadow-lg hover:shadow-gray-200/60',
        'transition-all duration-300 ease-out',
        'hover:border-gray-200 hover:-translate-y-1',
        'overflow-hidden',
        className
      )}
      aria-label={`Patient card for ${patient.patient_name}`}
    >
      {/* Top gradient decoration */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Card Content */}
      <div className="p-5">
        {/* Header: Avatar + Name + Age */}
        <div className="flex items-start gap-4 mb-4">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            {hasPhoto ? (
              <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-gray-100 group-hover:ring-blue-100 transition-all duration-300">
                <Image
                  src={patient.photo_url!}
                  alt={`Photo of ${patient.patient_name}`}
                  fill
                  className="object-cover"
                  sizes="56px"
                  onError={() => setImageError(true)}
                />
              </div>
            ) : (
              <div 
                className={cn(
                  'w-14 h-14 rounded-full flex items-center justify-center',
                  'text-white font-semibold text-lg',
                  'ring-2 ring-white shadow-md',
                  'group-hover:scale-105 transition-transform duration-300',
                  avatarColor
                )}
                aria-label={`Avatar for ${patient.patient_name}`}
              >
                {initials}
              </div>
            )}
            {/* Online indicator */}
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white" />
          </div>

          {/* Name and Age */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-base leading-tight truncate group-hover:text-blue-600 transition-colors duration-200">
              {patient.patient_name}
            </h3>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {patient.age} years
              </span>
              <span className="text-gray-300">•</span>
              <span className="text-xs text-gray-400 font-medium">
                ID: {patient.patient_id}
              </span>
            </div>
          </div>
        </div>

        {/* Medical Issue Badge */}
        <div className="mb-4">
          <span 
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full',
              'text-xs font-medium border',
              'transition-all duration-200 group-hover:scale-105',
              issueColor
            )}
          >
            <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
            {capitalizeWords(patient.medical_issue)}
          </span>
        </div>

        {/* Contact Information */}
        <div className="space-y-2.5 pt-3 border-t border-gray-50">
          {/* Email */}
          <div className="flex items-center gap-2.5 text-sm">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <Mail className="w-4 h-4 text-blue-500" aria-hidden="true" />
            </div>
            <span className={cn(
              'truncate',
              contact.email ? 'text-gray-600' : 'text-gray-400 italic'
            )}>
              {contact.email || 'No email provided'}
            </span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-2.5 text-sm">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Phone className="w-4 h-4 text-emerald-500" aria-hidden="true" />
            </div>
            <span className={cn(
              contact.number ? 'text-gray-600' : 'text-gray-400 italic'
            )}>
              {formatPhoneNumber(contact.number) || 'No phone provided'}
            </span>
          </div>

          {/* Address */}
          <div className="flex items-start gap-2.5 text-sm">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-amber-500" aria-hidden="true" />
            </div>
            <span className={cn(
              'line-clamp-2',
              contact.address ? 'text-gray-600' : 'text-gray-400 italic'
            )}>
              {contact.address || 'No address provided'}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom action bar - appears on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-0 group-hover:h-12 bg-gradient-to-t from-gray-50 to-transparent transition-all duration-300 flex items-end justify-center pb-2 opacity-0 group-hover:opacity-100">
        <button 
          className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors"
          aria-label={`View details for ${patient.patient_name}`}
        >
          View Details →
        </button>
      </div>
    </article>
  );
}

// Memoize to prevent unnecessary re-renders
export const PatientCard = memo(PatientCardComponent);
PatientCard.displayName = 'PatientCard';
