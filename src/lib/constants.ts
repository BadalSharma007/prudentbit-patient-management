/**
 * Application Constants
 * 
 * Centralized configuration values used throughout the application.
 * This ensures consistency and makes it easy to adjust settings.
 */

/**
 * Pagination configuration
 */
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  AVAILABLE_LIMITS: [6, 12, 24, 48] as const,
} as const;

/**
 * Debounce delays (in milliseconds)
 */
export const DEBOUNCE = {
  SEARCH: 300,
  FILTER: 200,
} as const;

/**
 * List of all medical issues in the dataset
 * Used for filter dropdowns and validation
 */
export const MEDICAL_ISSUES = [
  'fever',
  'headache',
  'sore throat',
  'sprained ankle',
  'rash',
  'ear infection',
  'sinusitis',
  'allergic reaction',
  'stomach ache',
  'broken arm',
] as const;

/**
 * Age range boundaries
 */
export const AGE_RANGE = {
  MIN: 0,
  MAX: 120,
} as const;

/**
 * Sort field options with display labels
 */
export const SORT_OPTIONS = [
  { value: 'patient_name', label: 'Name' },
  { value: 'age', label: 'Age' },
  { value: 'patient_id', label: 'ID' },
  { value: 'medical_issue', label: 'Medical Issue' },
] as const;

/**
 * Animation durations (in milliseconds)
 */
export const ANIMATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

/**
 * API endpoints
 */
export const API_ENDPOINTS = {
  PATIENTS: '/api/patients',
} as const;

/**
 * Local storage keys
 */
export const STORAGE_KEYS = {
  VIEW_MODE: 'patient-view-mode',
  ITEMS_PER_PAGE: 'patient-items-per-page',
} as const;

/**
 * Default placeholder image for patients without photos
 */
export const DEFAULT_AVATAR_URL = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%23e5e7eb" width="100" height="100"/><text x="50" y="50" text-anchor="middle" dy=".3em" fill="%239ca3af" font-size="40">?</text></svg>';

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  FETCH_FAILED: 'Failed to fetch patient data. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  INVALID_PARAMS: 'Invalid request parameters.',
  NOT_FOUND: 'No patients found matching your criteria.',
} as const;

/**
 * Success messages
 */
export const SUCCESS_MESSAGES = {
  DATA_LOADED: 'Patient data loaded successfully.',
} as const;
