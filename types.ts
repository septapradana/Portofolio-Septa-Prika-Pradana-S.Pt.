
export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  type: 'Internship' | 'Full-time' | 'Research' | 'Program';
}

export interface OrganizationalRole {
  title: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface Competency {
  title: string;
  description: string;
  icon: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}
