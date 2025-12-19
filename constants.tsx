
import { WorkExperience, Competency, Certification, OrganizationalRole } from './types';

export const EXPERIENCES: WorkExperience[] = [
  {
    id: 'exp-patriot',
    role: 'Patriot Expedition Program',
    company: 'Ministry of Transmigration RI × UNDIP',
    period: 'Aug 2025 – Dec 2025',
    location: 'Ende, NTT',
    type: 'Program',
    highlights: [
      'Drafted evaluation recommendation documents for transmigration areas',
      'Prepared development plans using livestock commodities as key sector potential'
    ]
  },
  {
    id: 'exp-cita',
    role: 'Milk Processing Industry Intern',
    company: 'CV Cita Nasional',
    period: 'Aug 2024 – Sept 2024',
    location: 'Semarang Regency',
    type: 'Internship',
    highlights: [
      'Monitored GMP implementation (hygiene, equipment sanitation, process flow)',
      'Supported pasteurized milk processing from raw material to finished product',
      'Identified potential SOP non-conformities for continuous improvement'
    ]
  },
  {
    id: 'exp-capita',
    role: 'Dairy Cattle Research Intern',
    company: 'CV Capita Farm',
    period: 'Jan 2024 – Feb 2024',
    location: 'Semarang Regency',
    type: 'Research',
    highlights: [
      'Assisted artificial insemination for heifers ready for breeding',
      'Managed calf nutrition (colostrum for 0–4 days, starter feed 5–90 days)',
      'Administered medication to calves with declining health'
    ]
  },
  {
    id: 'exp-charoen',
    role: 'Poultry Breeding Intern',
    company: 'PT Charoen Pokphand Indonesia',
    period: 'Dec 2022 – Jan 2023',
    location: 'Pekalongan, Central Java',
    type: 'Internship',
    highlights: [
      'Managed broiler breeder maintenance for population of nearly 200,000 birds',
      'Assisted in hatchery management and pre-maintenance area preparation'
    ]
  }
];

export const ORGANIZATIONAL: OrganizationalRole[] = [
  {
    title: 'Chief Coordinator',
    organization: 'Field Study Program (UNDIP)',
    period: 'Mar 2024 – Dec 2024',
    highlights: ['Coordinated visits to 10 livestock-related companies across 3 provinces']
  },
  {
    title: 'Internal Auditor / QA',
    organization: 'BEM FPP UNDIP',
    period: 'Mar 2024 – Dec 2024',
    highlights: ['Ensured organizational processes aligned with the vision and mission']
  },
  {
    title: 'Program Supervisor',
    organization: 'Festival Ternak dan Tani',
    period: 'Sept 2024 – Oct 2024',
    highlights: ['Supervised team performance for an event attended by 300 participants']
  },
  {
    title: 'Coordinator',
    organization: 'Bina Desa (BINDES)',
    period: 'Feb 2023 – Nov 2023',
    highlights: ['Provided training on livestock productivity and silage feed solutions']
  }
];

export const COMPETENCIES: Competency[] = [
  { title: 'Livestock Management', description: 'Breeding, Fattening, and Feed Storage', icon: '🐄' },
  { title: 'Clinical Assistance', description: 'AI & Medication Administration', icon: '💉' },
  { title: 'GMP Standards', description: 'Sanitation, personal hygiene & SOP auditing', icon: '📋' },
  { title: 'Research & Writing', description: 'Feed Analysis & Evaluation Reports', icon: '✍️' },
  { title: 'Public Speaking', description: 'MC, Moderator, & Keynote Experience', icon: '🎤' },
  { title: 'Digital Creative', description: 'Canva, CapCut, Adobe Photoshop', icon: '💻' }
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'Good Manufacturing Practices (GMP)', issuer: 'The CPD Certified Service', date: '2025' },
  { name: 'Poultry Vaccination Training', issuer: 'PT Medion Farma Jaya', date: '2024' },
  { name: 'Medion Group Scholarship', issuer: 'PT Medion Grup', date: '2024' }
];
