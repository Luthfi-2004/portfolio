const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const asset = (path: string) => `${BASE_PATH}${path}`;

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  featured?: boolean;
  summary: string;
  longDescription: string;
  architecture: string[];
  stack: string[];
  outcome: string;
  impactMetric: string;
  highlights: string[];
  demoUrl: string | null;
  repoUrl: string | null;
  deploymentType: 'Live Deployment' | 'Proprietary / Internal System' | 'Competition Winner';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  focus: string;
  points: string[];
  stack: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  issuedDate: string;
  validUntil?: string;
  category: string;
  credentialId: string;
  credentialNote: string;
  summary: string;
  credlyBadgeId?: string;
  verifyUrl?: string;
  /** Optional real certificate photo path in public/certificates/ for non-Credly awards. */
  photoPath?: string;
}

export interface GalleryItem {
  id: string;
  /** Drop a real .jpg/.png into public/gallery/ matching this path to replace the schematic UI preview. */
  photoPath: string;
  label: string;
  category: string;
  year: string;
  description: string;
  contextTags: string[];
  alt: string;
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
  avatar: asset('/profile.jpg'),
  roles: [
    'AI & Computer Vision Engineer',
    'Full-Stack Developer',
    'Industrial Digitalizer',
  ],
  headlineIntro: 'Building production computer vision QA pipelines, predictive ML services, and factory web systems.',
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

export const projects: ProjectItem[] = [
  {
    id: 'staypath-ai',
    index: '01',
    title: 'StayPath AI',
    subtitle: 'AI HR Burnout Predictor',
    category: 'Machine Learning & Full-Stack',
    year: '2025',
    featured: true,
    summary:
      'Full-stack HR risk evaluation platform combining a React and Express.js web layer with a Python Flask ML service to score employee burnout probability in real time.',
    longDescription:
      'HR teams often detect employee burnout too late because workload indicators are fragmented across spreadsheets. StayPath AI consolidates structured workload inputs in a React + Express.js dashboard and sends normalized feature payloads to an independent Python Flask inference API, returning instant risk tiers and actionable retention cues.',
    architecture: [
      'React Assessment UI',
      'Express.js API Gateway',
      'Python Flask Inference API',
      'ML Burnout Classifier',
    ],
    stack: ['React', 'Express.js', 'Python', 'Flask', 'Scikit-learn'],
    outcome: 'Live public deployment delivering sub-second burnout risk scoring and structured HR intervention cues.',
    impactMetric: 'Real-time ML risk classification via decoupled Express + Flask microservices',
    highlights: [
      'Decoupled React and Express.js web tier from Python Flask ML inference so models retrain without frontend redeploys',
      'Standardized input validation and risk-tier mapping for fast HR review across desktop and mobile',
      'Deployed live on Vercel for immediate interactive testing by stakeholders',
    ],
    demoUrl: 'https://staypath-ai-project.vercel.app/',
    repoUrl: 'https://github.com/Luthfi-2004',
    deploymentType: 'Live Deployment',
  },
  {
    id: 'greensand-reporting',
    index: '02',
    title: 'Greensand Reporting App',
    subtitle: 'Manufacturing Floor Digitalization',
    category: 'Industrial Web System',
    year: '2025',
    summary:
      'Shop-floor operational reporting system built with Laravel, CodeIgniter, and MySQL to replace handwritten sand-quality logs with validated real-time database capture.',
    longDescription:
      'Manual paper greensand logs on casting lines caused transcription errors and delayed shift handovers. Engineered an internal web reporting system aligned with factory SOPs that validates sand quality parameters at entry and compiles indexed MySQL shift summaries automatically for QC supervisors.',
    architecture: [
      'Shop-Floor Input Forms',
      'Laravel & CodeIgniter Core',
      'Indexed MySQL Storage',
      'Automated Shift QC Reports',
    ],
    stack: ['PHP', 'Laravel', 'CodeIgniter', 'MySQL'],
    outcome: 'Eliminated paper log bottlenecks and cut manual shift recap effort with automated QC reporting.',
    impactMetric: 'Automated daily shift QC recaps replacing handwritten foundry log sheets',
    highlights: [
      'Converted paper-based foundry sand logs into schema-validated relational MySQL records',
      'Mapped application workflows directly to plant SOPs for shift-to-shift audit traceability',
      'Indexed summary queries for rapid supervisor review on internal factory infrastructure',
    ],
    demoUrl: null,
    repoUrl: null,
    deploymentType: 'Proprietary / Internal System',
  },
  {
    id: 'resdigaza-technovision',
    index: '03',
    title: 'Resdigaza',
    subtitle: 'Technovision 2025: 1st Place',
    category: 'Software Innovation Winner',
    year: '2025',
    summary:
      'First-place winning web platform in Innovation Beyond Code at Technovision 2025, built to digitize fragmented operational workflows into a single tracked dashboard.',
    longDescription:
      'Built for Technovision 2025 to address slow manual coordination and lack of real-time operational visibility. Resdigaza pairs a responsive Next.js and TypeScript web interface with structured REST API endpoints and a relational PostgreSQL data layer so operators can submit, track, and verify status updates live.',
    architecture: [
      'Next.js App Interface',
      'REST API Service Layer',
      'PostgreSQL Relational DB',
      'Live Status & Audit Views',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'REST API', 'PostgreSQL'],
    outcome: 'Awarded 1st Place Overall in Software Innovation at Technovision 2025 after live technical evaluation.',
    impactMetric: '1st Place Winner (Innovation Beyond Code) with full live technical demo',
    highlights: [
      'Won 1st Place in Innovation Beyond Code at Technovision 2025 against competing engineering teams',
      'Delivered a working end-to-end prototype with persistent data flow rather than static slides',
      'Defended system architecture, data modeling, and edge-case handling before technical judges',
    ],
    demoUrl: 'https://resdigaza.my.id/',
    repoUrl: 'https://github.com/Luthfi-2004',
    deploymentType: 'Competition Winner',
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'inti-ganda-perdana',
    role: 'IT Quality Assurance Engineer',
    company: 'PT Inti Ganda Perdana',
    period: 'Aug 2026 - Present',
    location: 'Industrial Manufacturing',
    focus: 'Computer Vision QA & Real-Time Monitoring',
    points: [
      'Developed an AI monitoring system using computer vision and machine learning to support industrial quality control inspections.',
      'Collected and prepared visual datasets, trained and evaluated detection models, and tuned real-time inference performance.',
      'Integrated detection pipelines into a web monitoring dashboard presenting clear pass/fail inspection outputs.',
      'Applied Python, YOLO, OpenCV, MediaPipe, and Flask to live production floor constraints.',
    ],
    stack: ['Python', 'YOLO', 'OpenCV', 'MediaPipe', 'Flask'],
  },
  {
    id: 'asian-isuzu-casting',
    role: 'IT Programmer Intern',
    company: 'PT Asian Isuzu Casting Center',
    period: 'Aug 2025 - Jan 2026',
    location: 'Manufacturing IT',
    focus: 'QC Traceability Systems & Plant Infrastructure',
    points: [
      'Built a web-based Quality Control and Traceability application using PHP (Laravel) and MySQL to replace manual paper recording.',
      'Reduced human data-entry errors by 70% and accelerated management QC summary report rendering.',
      'Mapped factory SOPs and process flowcharts to guarantee system stability and audit compliance.',
      'Collaborated on ERP integration architecture and handled server/CCTV IP management plus Raspberry Pi troubleshooting.',
    ],
    stack: ['PHP', 'Laravel', 'MySQL', 'ERP Integration', 'Raspberry Pi'],
  },
  {
    id: 'freelance-developer',
    role: 'Freelance Web & AI Developer',
    company: 'Self-employed',
    period: 'Jul 2024 - Present',
    location: 'Remote / Indonesia',
    focus: 'Custom Web Modules & Predictive ML Apps',
    points: [
      'Built custom web application modules using PHP (Laravel and CodeIgniter) and MySQL tailored to client workflows.',
      'Translated operational bottlenecks for small businesses and academic teams into maintainable web features.',
      'Engineered StayPath AI, an HR employee burnout prediction system pairing React.js/Express.js with a Python/Flask ML backend.',
    ],
    stack: ['Laravel', 'CodeIgniter', 'React', 'Express.js', 'Python', 'Flask'],
  },
];

export const certificates: CertificateItem[] = [
  {
    id: 'aws-ai-practitioner',
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    year: '2026',
    issuedDate: 'November 22, 2026',
    validUntil: 'November 22, 2029',
    category: 'Cloud & AI Certification',
    credentialId: '9b9a3ee3341e4d31a58aa384c6768417',
    credentialNote: 'Valid until Nov 22, 2029',
    summary:
      'Validated foundational expertise in AI, machine learning, generative AI concepts, and responsible deployment on AWS.',
    credlyBadgeId: '3cc92ad0-47e5-4e2a-baef-bab9c56f08f3',
    verifyUrl: 'https://www.credly.com/badges/3cc92ad0-47e5-4e2a-baef-bab9c56f08f3/public_url',
  },
  {
    id: 'linux-foundation-lfs158',
    title: 'Introduction to Kubernetes (LFS158)',
    issuer: 'The Linux Foundation',
    year: '2026',
    issuedDate: 'October 21, 2026',
    category: 'Cloud Native & DevOps',
    credentialId: 'LF-dwd5jsugcl',
    credentialNote: 'Issued Oct 21, 2026',
    summary:
      'Completed official Linux Foundation training covering Kubernetes architecture, container orchestration, workloads, and cluster operations.',
    credlyBadgeId: '17c362a5-a497-4362-9ff2-5c2fe14c75ab',
    verifyUrl: 'https://www.credly.com/badges/17c362a5-a497-4362-9ff2-5c2fe14c75ab/public_url',
  },
  {
    id: 'technovision-2025',
    title: '1st Winner Software Innovation',
    issuer: 'Technovision 2025 (Resdigaza)',
    year: '2025',
    issuedDate: '2025',
    category: 'Competition Award',
    credentialId: 'TV-2025-IBC-01',
    credentialNote: 'Innovation Beyond Code Track',
    summary:
      'First place recognition for software architecture, full-stack execution, and live prototype delivery at Technovision 2025.',
    photoPath: asset('/certificates/cert-technovision-2025.jpg'),
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-01',
    photoPath: asset('/gallery/01-cv-qa-pipeline.jpg'),
    label: 'Computer Vision QA Pipeline',
    category: 'Quality Inspection',
    year: '2026',
    description:
      'Real-time YOLO, OpenCV, and MediaPipe defect detection feed integrated into a Flask pass/fail inspection dashboard for manufacturing QA.',
    contextTags: ['YOLO', 'OpenCV', 'Flask'],
    alt: 'Computer vision quality inspection pipeline architecture and monitoring readout',
  },
  {
    id: 'gallery-02',
    photoPath: asset('/gallery/02-staypath-dashboard.jpg'),
    label: 'StayPath AI Burnout Predictor',
    category: 'Machine Learning Web',
    year: '2025',
    description:
      'Interactive HR workload assessment dashboard connected to an independent Python Flask ML inference endpoint deployed on Vercel.',
    contextTags: ['React', 'Express.js', 'Python ML'],
    alt: 'StayPath AI burnout risk prediction dashboard overview',
  },
  {
    id: 'gallery-03',
    photoPath: asset('/gallery/03-technovision-award.jpg'),
    label: 'Technovision 2025: 1st Place',
    category: 'Software Innovation',
    year: '2025',
    description:
      'Live technical architecture presentation and 1st Place award for Resdigaza under the Innovation Beyond Code competition track.',
    contextTags: ['Resdigaza', '1st Place', 'Live Demo'],
    alt: 'Technovision 2025 first place software innovation highlight',
  },
  {
    id: 'gallery-04',
    photoPath: asset('/gallery/04-greensand-reporting.jpg'),
    label: 'Greensand Reporting System',
    category: 'Factory Digitalization',
    year: '2025',
    description:
      'Internal foundry sand-quality reporting interface built with Laravel, CodeIgniter, and MySQL to automate shift QC summaries.',
    contextTags: ['Laravel', 'CodeIgniter', 'MySQL'],
    alt: 'Greensand industrial shift reporting system overview',
  },
  {
    id: 'gallery-05',
    photoPath: asset('/gallery/05-qc-traceability.jpg'),
    label: 'QC Traceability & Edge Lab',
    category: 'Plant Infrastructure',
    year: '2025',
    description:
      'Manufacturing QC traceability workflows, ERP integration touchpoints, and Raspberry Pi edge device diagnostics on the plant floor.',
    contextTags: ['Traceability', 'ERP', 'Raspberry Pi'],
    alt: 'Industrial QC traceability and Raspberry Pi edge infrastructure overview',
  },
];

export const contact = {
  email: 'luthfi.rafanandanaufal@gmail.com',
  githubUrl: 'https://github.com/Luthfi-2004',
  githubHandle: 'Luthfi-2004',
  linkedinUrl: 'https://www.linkedin.com/in/luthfirafanandanaufal/',
  linkedinHandle: 'luthfirafanandanaufal',
};
