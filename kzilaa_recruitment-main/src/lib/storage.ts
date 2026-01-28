// Single localStorage key for all domains
const STORAGE_KEY = 'recruitment_form';

export interface FormResponses {
  [questionId: string]: string;
}

export interface AllDomainsData {
  [domain: string]: FormResponses;
}

// --- CORE STORAGE LOGIC ---

const loadAll = (): AllDomainsData => {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    console.error('Failed to load recruitment form storage:', err);
    return {};
  }
};

const saveAll = (data: AllDomainsData): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save recruitment form storage:', err);
  }
};

// --- DOMAIN SPECIFIC ACTIONS ---

export const saveResponses = (domain: string, responses: FormResponses): void => {
  const all = loadAll();
  all[domain.toLowerCase()] = responses;
  saveAll(all);
};

export const loadResponses = (domain: string): FormResponses => {
  const all = loadAll();
  return all[domain.toLowerCase()] || {};
};

export const clearResponses = (domain: string): void => {
  const all = loadAll();
  delete all[domain.toLowerCase()];
  saveAll(all);
};

export const updateResponse = (
  domain: string,
  questionId: string,
  answer: string
): FormResponses => {
  const lower = domain.toLowerCase();
  const all = loadAll();
  const current = all[lower] || {};

  const updated = { ...current, [questionId]: answer };
  all[lower] = updated;

  saveAll(all);
  return updated;
};

// --- API COMPATIBILITY HELPERS ---

/**
 * Converts local storage state into the Array format required by the POST API.
 * Output: [{ questionId: "id1", response: "ans1" }, ...]
 */
export const prepareForAPI = (domain: string) => {
  const responses = loadResponses(domain);
  return Object.entries(responses).map(([questionId, response]) => ({
    questionId,
    response,
  }));
};

/**
 * Takes the raw Question array from the GET API and populates LocalStorage.
 * This is crucial for pre-filling the form with data already saved on the server.
 */
export const syncFromAPI = (domain: string, apiQuestions: any[]): void => {
  const lower = domain.toLowerCase();
  const all = loadAll();
  const formatted: FormResponses = {};

  apiQuestions.forEach((q) => {
    // If the API returns existing responses in the RecruitmentQuestionResponse array
    if (q.RecruitmentQuestionResponse && q.RecruitmentQuestionResponse.length > 0) {
      formatted[q.id] = q.RecruitmentQuestionResponse[0].response;
    }
  });

  // Merge: Local storage answers take priority for unsaved changes, 
  // but API provides the base.
  all[lower] = { ...formatted, ...(all[lower] || {}) };
  saveAll(all);

  
};



export const setDomainStatus = (domainId: string, status: 'started' | 'submitted') => {
  if (typeof window === 'undefined') return;
  const allStatuses = JSON.parse(localStorage.getItem('domain_meta_status') || '{}');
  allStatuses[domainId] = status;
  localStorage.setItem('domain_meta_status', JSON.stringify(allStatuses));
};

export const getDomainStatus = (domainId: string): 'started' | 'submitted' | 'none' => {
  if (typeof window === 'undefined') return 'none';
  const allStatuses = JSON.parse(localStorage.getItem('domain_meta_status') || '{}');
  return allStatuses[domainId] || 'none';
};