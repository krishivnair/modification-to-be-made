/**
 * Domain Management API Service
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

export interface ApiResponse<T> {
  status: 'success' | 'error';
  message: string;
  data?: T;
}

export interface DomainItem {
  id: string;
  domain: string;
  subdomain: string;
  description: string;
}

export interface OptInResponse {
  candidate: {
    fullName: string;
    registerNumber: string;
  };
  clubDomain: {
    domain: string;
    subdomain: string;
  };
}

export const domainApi = {
  /**
   * GET /api/v1/recruitment/candidates/domains
   * Public endpoint to fetch all available tracks.
   */
  getAllDomains: async (): Promise<ApiResponse<DomainItem[]>> => {
    try {
      const response = await fetch(`${BASE_URL}/api/v1/recruitment/candidates/domains`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Failed to fetch domains');

      return result;
    } catch (error: any) {
      return { status: 'error', message: error.message };
    }
  },

  /**
   * POST /api/v1/recruitment/candidates/domains/opt
   * Authenticated endpoint to join a recruitment track.
   */
  optInToDomain: async (domainId: string): Promise<ApiResponse<OptInResponse>> => {
    const token = getAuthToken();

    try {
      const response = await fetch(`${BASE_URL}/api/v1/recruitment/candidates/domains/opt`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ domainId }),
      });

      const result = await response.json();

      // Handle 409 Conflict specifically if needed, otherwise generic error
      if (!response.ok) {
        throw new Error(result.message || 'Failed to opt-in');
      }

      return result;
    } catch (error: any) {
      return {
        status: 'error',
        message: error.message || 'Communication failure with the gatekeeper.',
      };
    }
  }
};