/**
 * Patient Type Definitions
 * 
 * These interfaces define the data structures used throughout the application
 * for managing patient information. The types are designed to be strict yet
 * flexible enough to handle real-world data inconsistencies (null values).
 */

/**
 * Contact information for a patient
 * All fields are nullable to handle incomplete data gracefully
 */
export interface PatientContact {
  address: string | null;
  number: string | null;
  email: string | null;
}

/**
 * Core patient data structure matching the API response
 */
export interface Patient {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string | null;
  contact: PatientContact[];
  medical_issue: MedicalIssue;
}

/**
 * Supported medical issues in the system
 * Using a union type ensures type safety when filtering
 */
export type MedicalIssue =
  | 'fever'
  | 'headache'
  | 'sore throat'
  | 'sprained ankle'
  | 'rash'
  | 'ear infection'
  | 'sinusitis'
  | 'allergic reaction'
  | 'stomach ache'
  | 'broken arm';

/**
 * API response structure for paginated patient data
 */
export interface PatientsResponse {
  data: Patient[];
  pagination: PaginationInfo;
  filters: AppliedFilters;
}

/**
 * Pagination metadata returned by the API
 */
export interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

/**
 * Filter state applied to the current query
 */
export interface AppliedFilters {
  search: string;
  medicalIssue: string;
  ageRange: AgeRange;
  sortBy: SortField;
  sortOrder: SortOrder;
}

/**
 * Age range filter structure
 */
export interface AgeRange {
  min: number | null;
  max: number | null;
}

/**
 * Fields available for sorting
 */
export type SortField = 'patient_name' | 'age' | 'patient_id' | 'medical_issue';

/**
 * Sort direction
 */
export type SortOrder = 'asc' | 'desc';

/**
 * View mode for displaying patient data
 */
export type ViewMode = 'card' | 'row';

/**
 * API query parameters for fetching patients
 */
export interface PatientQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  medicalIssue?: string;
  minAge?: number;
  maxAge?: number;
  sortBy?: SortField;
  sortOrder?: SortOrder;
}
