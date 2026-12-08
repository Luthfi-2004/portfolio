const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const asset = (path: string) => `${BASE_PATH}${path}`;

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface NavSection {
  label: string;
  href: string;
  id: string;
}

export const navSections: NavSection[] = [
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Certificates', href: '#certificates', id: 'certificates' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const profile = {
  initials: 'LRN.',
  name: 'Luthfi Rafananda Naufal',
  avatar: asset('/profile.webp'),
  roles: [
    'AI & Computer Vision Engineer',
    'Full-Stack Developer',
    'Industrial Digitalizer',
  ],
  headlineIntro:
    'Building production computer vision QA pipelines, predictive ML services, and factory web systems.',
  summary:
    'I engineer software where machine learning meets industrial operations: real-time visual inspection dashboards, traceability systems that eliminate manual recording errors, and full-stack web applications deployed for daily use.',
  location: 'Karawang, Indonesia',
  highlights: [
    {
      value: '1st Place',
      label: 'Technovision 2025',
      context: 'Software Innovation Winner, Resdigaza',
    },
  ] satisfies ImpactMetric[],
};
