export interface JobRequirements {
  title: string;
  requiredSkills: string;
  niceToHaveSkills: string;
  minExperience: number;
  minEducation: string;
  language?: string;
  area?: string;
}

export interface CandidateResult {
  id: string;
  fileName: string;
  name: string;
  email: string;
  phone: string;
  currentRole: string;
  totalExperience: number;
  relevantExperience: number;
  skillsFound: string[];
  missingSkills: string[];
  educationLevel: string;
  languages: string[];
  matchScore: number;
  decision: 'Interview' | 'No Interview';
  reason: string;
}

export interface ProcessingStats {
  total: number;
  processed: number;
  interviewCount: number;
  avgMatch: number;
  status: 'idle' | 'processing' | 'completed' | 'error';
  errorMessage?: string;
}

export interface AIRecommendations {
  rec1: string;
  rec2: string;
  rec3: string;
}