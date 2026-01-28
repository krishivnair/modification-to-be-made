export type Domain = 'technical' | 'creatives' | 'editorial' | 'corporate';

export interface Question {
  id: string;
  question: string;
  type: 'text' | 'textarea' | 'multiple-choice';
  options?: string[];
}

export const questionsByDomain: Record<Domain, Question[]> = {
  technical: [
    {
      id: 'q-1',
      question: 'Which stack are you most proficient in?',
      type: 'multiple-choice',
      options: ['Frontend (React/Next.js)', 'Backend (Node/Go/Python)', 'Fullstack', 'DevOps/Cloud'],
    },
    {
      id: 'q-2',
      question: 'Describe a complex technical challenge you solved recently.',
      type: 'textarea',
    },
    {
      id: 'tech-3',
      question: 'What is your preferred database and why?',
      type: 'text',
    },
    {
      id: 'tech-4',
      question: 'Link your GitHub profile or a specific project repository.',
      type: 'text',
    },
    {
      id: 'tech-5',
      question: 'How do you approach testing and CI/CD in your workflow?',
      type: 'textarea',
    },
  ],
  creatives: [
    {
      id: 'cr-1',
      question: 'Which design tools do you use primarily?',
      type: 'multiple-choice',
      options: ['Figma', 'Adobe Creative Suite', 'Spline/3D', 'Canva/Others'],
    },
    {
      id: 'cr-2',
      question: 'Provide a link to your portfolio (Behance, Dribbble, or Personal Site).',
      type: 'text',
    },
    {
      id: 'cr-3',
      question: 'Explain your process for turning a wireframe into a high-fidelity design.',
      type: 'textarea',
    },
    {
      id: 'cr-4',
      question: 'How do you handle feedback and iterations on your designs?',
      type: 'textarea',
    },
  ],
  editorial: [
    {
      id: 'ed-1',
      question: 'What type of content do you specialize in?',
      type: 'multiple-choice',
      options: ['Technical Writing', 'Copywriting', 'Social Media', 'Journalism'],
    },
    {
      id: 'ed-2',
      question: 'Share a link to a published piece or a writing sample.',
      type: 'text',
    },
    {
      id: 'ed-3',
      question: 'How do you ensure tone consistency across different platforms?',
      type: 'textarea',
    },
    {
      id: 'ed-4',
      question: 'Describe your research process before starting a new article.',
      type: 'textarea',
    },
  ],
  corporate: [
    {
      id: 'corp-1',
      question: 'Which area of management interests you most?',
      type: 'multiple-choice',
      options: ['Operations', 'Human Resources', 'Public Relations', 'Finance'],
    },
    {
      id: 'corp-2',
      question: 'How do you prioritize tasks when managing multiple high-stakes projects?',
      type: 'textarea',
    },
    {
      id: 'corp-3',
      question: 'Describe a situation where you had to lead a team through a crisis.',
      type: 'textarea',
    },
    {
      id: 'corp-4',
      question: 'What is your experience with CRM or Project Management tools (Jira, Notion, etc)?',
      type: 'text',
    },
  ],
};

export const getDomainQuestions = (domain: string | null): Question[] => {
  if (!domain) return [];
  const normalizedDomain = domain.toLowerCase() as Domain;
  return questionsByDomain[normalizedDomain] || [];
};