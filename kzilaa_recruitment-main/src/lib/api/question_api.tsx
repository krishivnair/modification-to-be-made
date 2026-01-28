const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

/**
 * Types for Recruitment Questions & Responses
 */
export interface QuestionResponse {
  response: string;
}

export interface Question {
  id: string;
  question: string;
  description: string | null;
  type: 'text' | 'multiple_choice';
  options: string[];
  isRequired: boolean;
  RecruitmentQuestionResponse: QuestionResponse[];
}

export interface SaveResponsePayload {
  questionId: string;
  response: string;
}

/**
 * Helper to get Authorization Header
 */
const getAuthHeader = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

/**
 * Question & Response API Functions
 */
export const QuestionAPI = {
  /**
   * GET: Retrieves all active questions for a specific domain.
   */
  getDomainQuestions: async (domainId: string): Promise<Question[]> => {
    const response = await fetch(`${BASE_URL}/api/v1/recruitment/candidates/domains/${domainId}/questions`, {
      method: 'GET',
      headers: getAuthHeader(),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch questions');
    return data.data?.questions || [];
  },

  /**
   * POST: Saves or updates responses for a specific domain.
   */
  saveResponses: async (domainId: string, responses: SaveResponsePayload[]) => {
    const response = await fetch(`${BASE_URL}/api/v1/recruitment/candidates/domains/${domainId}/responses`, {
      method: 'POST',
      headers: getAuthHeader(),
      body: JSON.stringify({ questionsResponse: responses }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to save responses');
    return data;
  },

  /**
   * POST: Submits the final application and locks editing.
   */
  submitFinalApplication: async (domainId: string) => {
    const response = await fetch(`${BASE_URL}/api/v1/recruitment/candidates/domains/${domainId}/submit`, {
      method: 'POST',
      headers: getAuthHeader(),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Submission failed');
    return data;
  }
};