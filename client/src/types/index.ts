export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface ResumeAnalysis {
  id: string;
  fileName: string;
  uploadDate: string;
  score: number;
  skills: string[];
  experience: ExperienceItem[] | string;
  education: EducationItem[];
  jobRoles?: string[];
  summary?: string;
  matchedJobs?: JobMatch[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  specialization?: string;
}

export interface JobMatch {
  id: string;
  jobTitle: string;
  company: string;
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  analyzedDate: string;
}

export interface AIsuggestion {
  category: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}
