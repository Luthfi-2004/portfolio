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
  highlights: string[];
  demoUrl: string | null;
  deploymentType: 'Live Deployment' | 'Internal Industrial System' | 'Competition Prototype';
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
  category: string;
  status: 'verified' | 'placeholder';
  credentialNote: string;
  summary: string;
  previewImage: string;
  replacePath: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  label: string;
  category: string;
  year: string;
  description: string;
  alt: string;
  isPlaceholder: boolean;
  replacePath: string;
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
      value: '70%',
      label: 'Error Reduced',
      context: 'QA Automation, PT Asian Isuzu Casting Center',
    },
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
      'Full-stack HR risk evaluation platform combining a React and Express web layer with a Python Flask machine learning service to score employee burnout risk.',
    longDescription:
      'StayPath AI evaluates employee workload indicators and predicts burnout probability in real time. The architecture separates interactive assessment workflows in React and Express.js from the Python Flask inference endpoint so predictive models can be retrained and deployed independently.',
    architecture: [
      'React Client Dashboard',
      'Express.js API Layer',
      'Python Flask Inference API',
      'ML Burnout Risk Model',
    ],
    stack: ['React', 'Express.js', 'Python', 'Flask', 'Machine Learning'],
    outcome: 'Live public web deployment delivering instant burnout risk scoring and structured HR recommendations.',
    highlights: [
      'Decoupled React and Express.js frontend from Python Flask machine learning inference',
      'Real-time burnout risk classification with structured intervention cues for HR reviewers',
      'End-to-end form validation and inference state handling across desktop and mobile',
      'Deployed publicly on Vercel for direct live testing',
    ],
    demoUrl: 'https://staypath-ai-project.vercel.app/',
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
      'Factory operational reporting web system built with Laravel, CodeIgniter, and MySQL to replace paper-based sand quality logs with structured real-time capture.',
    longDescription:
      'Engineered to digitize daily greensand inspection and operational logs on the manufacturing floor. Replacing handwritten sheets with validated database records shortened management reporting cycles and standardized traceability across shifts.',
    architecture: [
      'Shop-Floor Input Forms',
      'Laravel & CodeIgniter Core',
      'Indexed MySQL Storage',
      'Automated QC Summaries',
    ],
    stack: ['Laravel', 'CodeIgniter', 'PHP', 'MySQL'],
    outcome: 'Eliminated paper log bottlenecks with structured digital capture and automated shift reporting.',
    highlights: [
      'Converted manual factory paper logs into validated relational records',
      'Aligned application flowcharts strictly with shop-floor operating procedures',
      'Optimized MySQL queries for fast QC summary report generation',
      'Built for internal manufacturing reliability without public internet exposure',
    ],
    demoUrl: null,
    deploymentType: 'Internal Industrial System',
  },
  {
    id: 'resdigaza-technovision',
    index: '03',
    title: 'Resdigaza',
    subtitle: 'Technovision 2025: 1st Place',
    category: 'Software Innovation Award',
    year: '2025',
    summary:
      'First place winning software engineering entry in the Innovation Beyond Code category at Technovision 2025.',
    longDescription:
      'Designed, architected, and presented Resdigaza for Technovision 2025 under the Innovation Beyond Code competition track. Judged first overall for practical problem framing, full-stack technical execution, and live demonstration reliability.',
    architecture: [
      'Domain Problem Framing',
      'Full-Stack System Build',
      'Live Technical Demo',
      '1st Place Jury Evaluation',
    ],
    stack: ['Full-Stack', 'System Design', 'Web Engineering'],
    outcome: 'Awarded 1st Place Winner in Software Innovation at Technovision 2025.',
    highlights: [
      '1st Place Winner in Innovation Beyond Code at Technovision 2025',
      'Delivered complete end-to-end functional prototype under competition deadlines',
      'Defended architectural decisions directly before technical judges',
      'Focused on measurable operational utility over slide-deck concepts',
    ],
    demoUrl: null,
    deploymentType: 'Competition Prototype',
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
    id: 'technovision-2025',
    title: '1st Winner Software Innovation',
    issuer: 'Technovision 2025 (Resdigaza)',
    year: '2025',
    category: 'Competition Award',
    status: 'verified',
    credentialNote: 'Innovation Beyond Code Track',
    summary:
      'First place recognition for software architecture and live prototype delivery at Technovision 2025.',
    previewImage: asset('/certificates/cert-technovision-2025.svg'),
    replacePath: 'public/certificates/cert-technovision-2025.svg',
  },
  {
    id: 'aicc-internship',
    title: 'Industrial IT Internship',
    issuer: 'PT Asian Isuzu Casting Center',
    year: '2026',
    category: 'Industrial Experience',
    status: 'verified',
    credentialNote: 'Aug 2025 - Jan 2026 (6 Months)',
    summary:
      'Official completion credential for industrial IT programming, QC traceability digitalization, and plant infrastructure support.',
    previewImage: asset('/certificates/cert-aicc-internship.svg'),
    replacePath: 'public/certificates/cert-aicc-internship.svg',
  },
  {
    id: 'slot-technical-01',
    title: 'AI & Computer Vision Certification',
    issuer: 'Coming Soon',
    year: '2026',
    category: 'AI / Vision',
    status: 'placeholder',
    credentialNote: 'Upcoming Credential',
    summary: 'Reserved entry for upcoming computer vision and machine learning certification.',
    previewImage: asset('/certificates/cert-slot-01.svg'),
    replacePath: 'public/certificates/cert-slot-01.svg',
  },
  {
    id: 'slot-technical-02',
    title: 'Backend & Systems Certification',
    issuer: 'Coming Soon',
    year: '2026',
    category: 'Backend / Systems',
    status: 'placeholder',
    credentialNote: 'Upcoming Credential',
    summary: 'Reserved entry for upcoming backend architecture and industrial systems certification.',
    previewImage: asset('/certificates/cert-slot-02.svg'),
    replacePath: 'public/certificates/cert-slot-02.svg',
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-01',
    image: asset('/gallery/01-cv-qa-pipeline.svg'),
    label: 'Computer Vision QA Pipeline',
    category: 'Quality Inspection',
    year: '2026',
    description:
      'Placeholder panel for real-time YOLO, OpenCV, and MediaPipe visual quality monitoring screenshots at PT Inti Ganda Perdana.',
    alt: 'Monochrome schematic placeholder representing a computer vision quality inspection pipeline',
    isPlaceholder: true,
    replacePath: 'public/gallery/01-cv-qa-pipeline.svg',
  },
  {
    id: 'gallery-02',
    image: asset('/gallery/02-staypath-dashboard.svg'),
    label: 'StayPath AI Interface',
    category: 'Machine Learning Web',
    year: '2025',
    description:
      'Placeholder panel for StayPath AI burnout prediction dashboard captures and model scoring views.',
    alt: 'Monochrome schematic placeholder representing the StayPath AI prediction dashboard',
    isPlaceholder: true,
    replacePath: 'public/gallery/02-staypath-dashboard.svg',
  },
  {
    id: 'gallery-03',
    image: asset('/gallery/03-technovision-award.svg'),
    label: 'Technovision 2025 Award',
    category: '1st Place Recognition',
    year: '2025',
    description:
      'Placeholder panel for Technovision 2025 competition presentation and first place award documentation.',
    alt: 'Monochrome schematic placeholder representing the Technovision 2025 first place award',
    isPlaceholder: true,
    replacePath: 'public/gallery/03-technovision-award.svg',
  },
  {
    id: 'gallery-04',
    image: asset('/gallery/04-greensand-reporting.svg'),
    label: 'Greensand Reporting System',
    category: 'Factory Digitalization',
    year: '2025',
    description:
      'Placeholder panel for industrial sand reporting views and shift digitalization workflows.',
    alt: 'Monochrome schematic placeholder representing the Greensand industrial reporting system',
    isPlaceholder: true,
    replacePath: 'public/gallery/04-greensand-reporting.svg',
  },
  {
    id: 'gallery-05',
    image: asset('/gallery/05-qc-traceability.svg'),
    label: 'QC Traceability & Edge Lab',
    category: 'Plant Infrastructure',
    year: '2025',
    description:
      'Placeholder panel for plant QC traceability workflows, ERP integration diagrams, and Raspberry Pi lab setups.',
    alt: 'Monochrome schematic placeholder representing industrial QC traceability and edge hardware setup',
    isPlaceholder: true,
    replacePath: 'public/gallery/05-qc-traceability.svg',
  },
];

export const contact = {
  email: 'luthfi.rafanandanaufal@gmail.com',
  githubUrl: 'https://github.com/Luthfi-2004',
  githubHandle: 'Luthfi-2004',
  linkedinUrl: 'https://www.linkedin.com/in/luthfirafanandanaufal/',
  linkedinHandle: 'luthfirafanandanaufal',
};
