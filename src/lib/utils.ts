import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes with proper conflict resolution
 * 
 * This combines clsx for conditional classes with tailwind-merge to handle
 * Tailwind CSS class conflicts intelligently (e.g., 'p-2 p-4' becomes 'p-4')
 * 
 * @example
 * cn('px-2 py-1', isActive && 'bg-blue-500', 'px-4')
 * // Returns: 'py-1 px-4 bg-blue-500' (if isActive is true)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Debounce function for optimizing expensive operations
 * 
 * Creates a debounced version of a function that delays execution
 * until after the specified delay has elapsed since the last call.
 * 
 * @param func - The function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced function
 * 
 * @example
 * const debouncedSearch = debounce((term: string) => fetchResults(term), 300);
 */
export function debounce<T extends (...args: Parameters<T>) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
}

/**
 * Format phone number for display
 * Handles various input formats and returns a consistent display format
 */
export function formatPhoneNumber(phone: string | null): string {
  if (!phone) return 'N/A';
  
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '');
  
  // If it's a 10-digit number, format it
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  
  // Return original if format doesn't match
  return phone;
}

/**
 * Truncate text to specified length with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}

/**
 * Get initials from a name
 * Used for avatar fallbacks
 */
export function getInitials(name: string): string {
  const parts = name.split(' ').filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

/**
 * Get appropriate color class for medical issue badge
 * Returns Tailwind CSS classes for consistent color coding
 */
export function getMedicalIssueColor(issue: string): string {
  const colorMap: Record<string, string> = {
    fever: 'bg-red-100 text-red-800 border-red-200',
    headache: 'bg-amber-100 text-amber-800 border-amber-200',
    'sore throat': 'bg-orange-100 text-orange-800 border-orange-200',
    'sprained ankle': 'bg-purple-100 text-purple-800 border-purple-200',
    rash: 'bg-pink-100 text-pink-800 border-pink-200',
    'ear infection': 'bg-cyan-100 text-cyan-800 border-cyan-200',
    sinusitis: 'bg-teal-100 text-teal-800 border-teal-200',
    'allergic reaction': 'bg-rose-100 text-rose-800 border-rose-200',
    'stomach ache': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'broken arm': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  };

  return colorMap[issue.toLowerCase()] || 'bg-gray-100 text-gray-800 border-gray-200';
}

/**
 * Generate a deterministic color for avatar based on name
 * Ensures same name always gets same color
 */
export function getAvatarColor(name: string): string {
  const colors = [
    'bg-gradient-to-br from-blue-500 to-blue-600',
    'bg-gradient-to-br from-emerald-500 to-emerald-600',
    'bg-gradient-to-br from-violet-500 to-violet-600',
    'bg-gradient-to-br from-amber-500 to-amber-600',
    'bg-gradient-to-br from-rose-500 to-rose-600',
    'bg-gradient-to-br from-cyan-500 to-cyan-600',
    'bg-gradient-to-br from-indigo-500 to-indigo-600',
    'bg-gradient-to-br from-teal-500 to-teal-600',
    'bg-gradient-to-br from-orange-500 to-orange-600',
    'bg-gradient-to-br from-pink-500 to-pink-600',
  ];

  // Generate a simple hash from the name
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  return colors[Math.abs(hash) % colors.length];
}

/**
 * Build URL with query parameters
 * Handles undefined/null values by omitting them
 */
export function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });
  
  return searchParams.toString();
}

/**
 * Parse numeric value from string, returning null if invalid
 */
export function parseNumericParam(value: string | null): number | null {
  if (!value) return null;
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? null : parsed;
}

/**
 * Capitalize first letter of each word
 */
export function capitalizeWords(text: string): string {
  return text
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Get age category label
 */
export function getAgeCategory(age: number): string {
  if (age < 13) return 'Child';
  if (age < 20) return 'Teenager';
  if (age < 40) return 'Young Adult';
  if (age < 60) return 'Adult';
  return 'Senior';
}
