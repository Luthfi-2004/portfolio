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
  /** Optional real certificate preview image in public/certificates/. */
  photoPath?: string;
  /** Optional official certificate PDF in public/certificates/. */
  pdfUrl?: string;
  /** Optional graduation letter PDF in public/certificates/. */
  letterUrl?: string;
}

export interface AdditionalCertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  image?: string;
  credentialId?: string;
  verifyUrl?: string;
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
    repoUrl: 'https://github.com/Luthfi-2004/staypath-ai-project',
    deploymentType: 'Live Deployment',
  },
  {
    id: 'bilbul-interactive',
    index: '02',
    title: 'BilBul',
    subtitle: 'Interactive Integer Learning LMS',
    category: 'EdTech & Full-Stack Web',
    year: '2026',
    summary:
      'Interactive math learning platform for mixed integer operations (KABATAKU) with a real-time Teacher Admin Dashboard, dynamic CMS, and 8-step gamified student flow.',
    longDescription:
      'Built to make Grade 7 integer arithmetic (KABATAKU) structured and measurable for both teachers and students. BilBul separates a Teacher Admin Dashboard (student account provisioning, live real-time progress table, dynamic Question Bank and Material CMS, plus 1-click Excel report export) from a guided 8-step Student Journey featuring an interactive simulator, pre/post diagnostics, and 7 achievement badges.',
    architecture: [
      'Role-Based Auth (Guru & Siswa)',
      'Dynamic Question & Material CMS',
      'Live Real-Time Progress Sync',
      'One-Click Excel (.xlsx) Export',
    ],
    stack: ['JavaScript', 'Tailwind CSS', 'PostgreSQL', 'Real-Time Sync', 'Excel Export'],
    outcome: 'Live EdTech deployment enabling instant score tracking, custom CMS editing, and automated Excel grade reports.',
    impactMetric: 'Real-time student progress tracking with 8-step guided learning and 1-click Excel export',
    highlights: [
      'Teacher Admin Dashboard with live real-time mastery tracking comparing pre-test vs final quiz scores',
      'Built-in CMS for managing dynamic question banks, lesson materials, and teacher-provisioned student accounts',
      'Guided 8-step student learning path with interactive simulator and 7 collectible achievement badges',
      'One-click Excel (.xlsx) grade report export deployed live on Vercel',
    ],
    demoUrl: 'https://bilangan-bulat-interaktif.vercel.app/',
    repoUrl: 'https://github.com/Luthfi-2004/bilangan-bulat-interaktif',
    deploymentType: 'Live Deployment',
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
    location: 'Quality Engineering Division',
    focus: 'VisionQE: Brake Caliper AI Inspection & PLC Integration',
    points: [
      'Engineered VisionQE, an industrial AI inspection system verifying 11 brake caliper assembly components and operator marker SOP sequences in real time.',
      'Architected a hybrid edge pipeline pairing a Windows DirectShow camera streamer with a Dockerized PyTorch CUDA FP16 container running YOLO detection and segmentation models.',
      'Integrated direct Ethernet handshake communication with Mitsubishi MELSEC FX5U PLC (MC Protocol 3E / SLMP) for automated pass/fail line interlocks.',
      'Built a Flask 3 kiosk HMI dashboard with Picture-in-Picture NG defect snapshots, SQLite WAL logging, and offline air-gapped Docker deployment.',
    ],
    stack: ['Python', 'PyTorch', 'YOLO', 'OpenCV', 'Docker', 'Flask'],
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
    id: 'coding-camp-dbs-2026',
    title: 'Coding Camp 2026: Full-Stack Web Developer',
    issuer: 'DBS Foundation · Dicoding Indonesia',
    year: '2026',
    issuedDate: 'July 2026',
    category: 'Intensive Program',
    credentialId: 'CFCC349D6Y2410',
    credentialNote: 'Coding Camp powered by DBS Foundation',
    summary:
      'Completed intensive Full-Stack Web Developer program covering modern React front-end architecture, JavaScript back-end APIs, and production deployment.',
    photoPath: asset('/certificates/coding-camp-2026-certificate.jpg'),
    pdfUrl: asset('/certificates/coding-camp-2026-certificate.pdf'),
    letterUrl: asset('/certificates/coding-camp-2026-graduation-letter.pdf'),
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

export const additionalCertificates: AdditionalCertificateItem[] = [
  {
    id: 'dicoding-backend-fundamental',
    title: 'Belajar Fundamental Back-End dengan JavaScript',
    issuer: 'Dicoding Indonesia',
    category: 'Back-End',
    image: asset('/certificates/dicoding-1OP8RE2DLZQK.jpg'),
    credentialId: '1OP8RE2DLZQK',
    verifyUrl: 'https://www.dicoding.com/certificates/1OP8RE2DLZQK',
  },
  {
    id: 'dicoding-backend-pemula',
    title: 'Belajar Back-End Pemula dengan JavaScript',
    issuer: 'Dicoding Indonesia',
    category: 'Back-End',
    image: asset('/certificates/dicoding-53XE1OOGVZRN.jpg'),
    credentialId: '53XE1OOGVZRN',
    verifyUrl: 'https://www.dicoding.com/certificates/53XE1OOGVZRN',
  },
  {
    id: 'dicoding-react-fundamental',
    title: 'Belajar Fundamental Aplikasi Web dengan React',
    issuer: 'Dicoding Indonesia',
    category: 'Front-End',
    image: asset('/certificates/dicoding-6RPN76NG9X2M.jpg'),
    credentialId: '6RPN76NG9X2M',
    verifyUrl: 'https://www.dicoding.com/certificates/6RPN76NG9X2M',
  },
  {
    id: 'dicoding-react-app',
    title: 'Belajar Membuat Aplikasi Web dengan React',
    issuer: 'Dicoding Indonesia',
    category: 'Front-End',
    image: asset('/certificates/dicoding-RVZK06J4QZD5.jpg'),
    credentialId: 'RVZK06J4QZD5',
    verifyUrl: 'https://www.dicoding.com/certificates/RVZK06J4QZD5',
  },
  {
    id: 'dicoding-frontend-pemula',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    category: 'Front-End',
    image: asset('/certificates/dicoding-KEXLQGVK0PG2.jpg'),
    credentialId: 'KEXLQGVK0PG2',
    verifyUrl: 'https://www.dicoding.com/certificates/KEXLQGVK0PG2',
  },
  {
    id: 'dicoding-aws-cloud-genai',
    title: 'Belajar Dasar Cloud dan Gen AI di AWS',
    issuer: 'Dicoding Indonesia',
    category: 'AI & Cloud',
    image: asset('/certificates/dicoding-KEXLQEW30PG2.jpg'),
    credentialId: 'KEXLQEW30PG2',
    verifyUrl: 'https://www.dicoding.com/certificates/KEXLQEW30PG2',
  },
  {
    id: 'dicoding-data-science-fabric',
    title: 'Belajar Penerapan Data Science dengan Microsoft Fabric',
    issuer: 'Dicoding Indonesia',
    category: 'Data Science',
    image: asset('/certificates/dicoding-2VX35GQ2JPYQ.jpg'),
    credentialId: '2VX35GQ2JPYQ',
    verifyUrl: 'https://www.dicoding.com/certificates/2VX35GQ2JPYQ',
  },
  {
    id: 'huawei-overview-ai',
    title: 'Overview of AI (Indonesian)',
    issuer: 'Huawei',
    category: 'AI & Cloud',
  },
  {
    id: 'dicoding-dasar-ai',
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    category: 'AI & Cloud',
    image: asset('/certificates/dicoding-RVZKGRW4OXD5.jpg'),
    credentialId: 'RVZKGRW4OXD5',
    verifyUrl: 'https://www.dicoding.com/certificates/RVZKGRW4OXD5',
  },
  {
    id: 'dicoding-dasar-js',
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Indonesia',
    category: 'Web & Core',
    image: asset('/certificates/dicoding-2VX301MEJXYQ.jpg'),
    credentialId: '2VX301MEJXYQ',
    verifyUrl: 'https://www.dicoding.com/certificates/2VX301MEJXYQ',
  },
  {
    id: 'dicoding-dasar-web-1',
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    category: 'Web & Core',
    image: asset('/certificates/dicoding-2VX301O83XYQ.jpg'),
    credentialId: '2VX301O83XYQ',
    verifyUrl: 'https://www.dicoding.com/certificates/2VX301O83XYQ',
  },
  {
    id: 'dicoding-logic-101',
    title: 'Pengenalan ke Logika Pemrograman (Programming Logic 101)',
    issuer: 'Dicoding Indonesia',
    category: 'Foundations',
    image: asset('/certificates/dicoding-RVZK09GGOZD5.jpg'),
    credentialId: 'RVZK09GGOZD5',
    verifyUrl: 'https://www.dicoding.com/certificates/RVZK09GGOZD5',
  },
  {
    id: 'dicoding-software-dev',
    title: 'Memulai Dasar Pemrograman untuk Menjadi Pengembang Software',
    issuer: 'Dicoding Indonesia',
    category: 'Foundations',
    image: asset('/certificates/dicoding-EYX4KD446PDL.jpg'),
    credentialId: 'EYX4KD446PDL',
    verifyUrl: 'https://www.dicoding.com/certificates/EYX4KD446PDL',
  },
  {
    id: 'dicoding-financial-literacy',
    title: 'Introduction to Financial Literacy',
    issuer: 'Dicoding Indonesia',
    category: 'General',
    image: asset('/certificates/dicoding-4EXG3L5DDZRL.jpg'),
    credentialId: '4EXG3L5DDZRL',
    verifyUrl: 'https://www.dicoding.com/certificates/4EXG3L5DDZRL',
  },
  {
    id: 'dicoding-dasar-web-2',
    title: 'Belajar Dasar Pemrograman Web (Archive)',
    issuer: 'Dicoding Indonesia',
    category: 'Web & Core',
    image: asset('/certificates/dicoding-6RPNG1YE9Z2M.jpg'),
    credentialId: '6RPNG1YE9Z2M',
    verifyUrl: 'https://www.dicoding.com/certificates/6RPNG1YE9Z2M',
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-technovision-01',
    photoPath: asset('/gallery/technovision-01.jpg'),
    label: 'Technovision 2025: 1st Place Winner',
    category: 'Software Innovation',
    year: '2025',
    description:
      'First place award moment for Resdigaza in the Innovation Beyond Code track at Technovision 2025.',
    contextTags: ['Resdigaza', '1st Place', 'Technovision 2025'],
    alt: 'Luthfi Rafananda Naufal receiving 1st Place award at Technovision 2025',
  },
  {
    id: 'gallery-technovision-02',
    photoPath: asset('/gallery/technovision-02.jpg'),
    label: 'Technovision 2025 Stage Recognition',
    category: 'Competition Highlight',
    year: '2025',
    description:
      'Award ceremony and technical evaluation highlight following the live Resdigaza demonstration.',
    contextTags: ['Resdigaza', 'Live Demo', 'Award'],
    alt: 'Stage recognition during Technovision 2025 award ceremony',
  },
  {
    id: 'gallery-technovision-03',
    photoPath: asset('/gallery/technovision-03.jpg'),
    label: 'Technovision 2025 Documentation',
    category: 'Software Innovation',
    year: '2025',
    description:
      'Event documentation from Technovision 2025 after presenting the full-stack Resdigaza platform.',
    contextTags: ['Full-Stack', 'Technovision 2025'],
    alt: 'Documentation photo from Technovision 2025 competition',
  },
  {
    id: 'gallery-01',
    photoPath: asset('/gallery/01-cv-qa-pipeline.jpg'),
    label: 'VisionQE: Brake Caliper AI Inspection',
    category: 'Industrial Machine Vision',
    year: '2026',
    description:
      'Hybrid DirectShow + Docker CUDA FP16 inspection pipeline running YOLO detection & segmentation for 11-component brake caliper verification with Mitsubishi FX5U PLC SLMP interlocks.',
    contextTags: ['PyTorch CUDA', 'YOLO', 'Docker', 'PLC SLMP'],
    alt: 'VisionQE industrial brake caliper AI inspection architecture overview',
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
