import { NextRequest, NextResponse } from 'next/server';
import patientsData from '@/data/patients.json';
import type { 
  Patient, 
  PatientsResponse, 
  SortField, 
  SortOrder 
} from '@/types';

/**
 * GET /api/patients
 * 
 * Retrieves paginated and filtered patient data.
 * 
 * Query Parameters:
 * - page (number): Page number for pagination (default: 1)
 * - limit (number): Number of items per page (default: 12)
 * - search (string): Search term for patient name
 * - medicalIssue (string): Filter by medical issue
 * - minAge (number): Minimum age filter
 * - maxAge (number): Maximum age filter
 * - sortBy (string): Field to sort by (patient_name, age, patient_id, medical_issue)
 * - sortOrder (string): Sort direction (asc, desc)
 * 
 * @returns PatientsResponse with paginated data and metadata
 */
export async function GET(request: NextRequest): Promise<NextResponse<PatientsResponse | { error: string }>> {
  try {
    // Parse query parameters
    const { searchParams } = new URL(request.url);
    
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '12', 10)));
    const search = searchParams.get('search')?.toLowerCase().trim() || '';
    const medicalIssue = searchParams.get('medicalIssue')?.toLowerCase() || '';
    const minAge = searchParams.get('minAge') ? parseInt(searchParams.get('minAge')!, 10) : null;
    const maxAge = searchParams.get('maxAge') ? parseInt(searchParams.get('maxAge')!, 10) : null;
    const sortBy = (searchParams.get('sortBy') as SortField) || 'patient_id';
    const sortOrder = (searchParams.get('sortOrder') as SortOrder) || 'asc';

    // Type assertion for imported JSON data
    let patients: Patient[] = patientsData as Patient[];

    // Apply search filter
    if (search) {
      patients = patients.filter((patient) => {
        const nameMatch = patient.patient_name.toLowerCase().includes(search);
        const emailMatch = patient.contact.some(
          (c) => c.email?.toLowerCase().includes(search)
        );
        const phoneMatch = patient.contact.some(
          (c) => c.number?.includes(search)
        );
        return nameMatch || emailMatch || phoneMatch;
      });
    }

    // Apply medical issue filter
    if (medicalIssue) {
      patients = patients.filter(
        (patient) => patient.medical_issue.toLowerCase() === medicalIssue
      );
    }

    // Apply age range filter
    if (minAge !== null && !isNaN(minAge)) {
      patients = patients.filter((patient) => patient.age >= minAge);
    }
    if (maxAge !== null && !isNaN(maxAge)) {
      patients = patients.filter((patient) => patient.age <= maxAge);
    }

    // Apply sorting
    patients = sortPatients(patients, sortBy, sortOrder);

    // Calculate pagination
    const total = patients.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paginatedData = patients.slice(offset, offset + limit);

    // Build response
    const response: PatientsResponse = {
      data: paginatedData,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
      filters: {
        search,
        medicalIssue,
        ageRange: { min: minAge, max: maxAge },
        sortBy,
        sortOrder,
      },
    };

    // Add artificial delay to simulate real API behavior (remove in production)
    // await new Promise(resolve => setTimeout(resolve, 200));

    return NextResponse.json(response, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    console.error('Error fetching patients:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Sort patients by specified field and order
 */
function sortPatients(
  patients: Patient[],
  sortBy: SortField,
  sortOrder: SortOrder
): Patient[] {
  return [...patients].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'patient_name':
        comparison = a.patient_name.localeCompare(b.patient_name);
        break;
      case 'age':
        comparison = a.age - b.age;
        break;
      case 'patient_id':
        comparison = a.patient_id - b.patient_id;
        break;
      case 'medical_issue':
        comparison = a.medical_issue.localeCompare(b.medical_issue);
        break;
      default:
        comparison = a.patient_id - b.patient_id;
    }

    return sortOrder === 'desc' ? -comparison : comparison;
  });
}
