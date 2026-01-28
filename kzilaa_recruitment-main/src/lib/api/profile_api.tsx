/**
 * API Service Layer for SRMKZILLA Recruitment Portal
 * Handles Profile Retrieval and Updates
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

/**
 * Helper to retrieve the JWT token from local storage
 */
const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

export interface ProfileData {
  fullName: string;
  studentEmail: string;
  registerNumber: string;
  yearOfStudy: number;
  profilePicture: string;
  contactNumber: string;
  personalEmail: string;
  department: string;
  section: string;
  githubProfile: string;
  linkedinProfile: string;
  degree: string;
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  message: string;
  data?: T;
}

export const profileApi = {
  /**
   * GET /api/v1/recruitment/candidates/auth/profile
   * Fetches the full profile of the authenticated user
   */
  getProfile: async (): Promise<ApiResponse<ProfileData>> => {
    const token = getAuthToken();
    
    try {
      const response = await fetch(`${BASE_URL}/api/v1/recruitment/candidates/auth/profile`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch profile');
      }

      return result;
    } catch (error: any) {
      return {
        status: 'error',
        message: error.message || 'Network error occurred',
      };
    }
  },

  /**
   * PATCH /api/v1/recruitment/candidates/auth/profile
   * Updates mutable fields. Note: Read-only fields (name, regNo) 
   * should be filtered out or handled by the backend.
   */
  updateProfile: async (payload: Partial<ProfileData>): Promise<ApiResponse<ProfileData>> => {
    const token = getAuthToken();

    try {
      const response = await fetch(`${BASE_URL}/api/v1/recruitment/candidates/auth/profile`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Validation error');
      }

      return result;
    } catch (error: any) {
      return {
        status: 'error',
        message: error.message || 'Update failed',
      };
    }
  }
};