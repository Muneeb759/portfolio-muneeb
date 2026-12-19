/**
 * All site content. Facts come from the previous site, Credly, Linktree and the
 * QORA repositories. Edit text here, not in the components.
 */

export const SITE = 'https://m-muneeb.netlify.app';

export const profile = {
  name: 'Muhammad Muneeb',
  short: 'Muneeb',
  email: 'muneebameer2004@gmail.com',
  github: 'https://github.com/Muneeb759',
  linkedin: 'https://www.linkedin.com/in/muhammad-muneeb19/',
  credly: 'https://www.credly.com/users/m.muneeb',
  resume: 'https://drive.google.com/file/d/1iYwEPNzarmzpZ3PReb-GdzHRPG_a2r5H/view',
  timeZone: 'Asia/Karachi',
  city: 'Karachi',
};

/** Hero notepad: one line per flip. The photo stays the same. */
export const roles = ['Software Developer', 'ML Engineer', 'SaaS Builder', 'Computer Vision Dev', 'Published Researcher'];

export const portrait = '/img/muneeb.webp';

/** Ability card: dots = how much real use, with the evidence beside it. No made-up percentages. */
export const abilities = [
  { name: 'T-SQL & SQL Server', level: 5, note: 'daily, in production' },
  { name: 'Python & FastAPI', level: 5, note: 'production + QORA' },
  { name: 'React', level: 4, note: 'production + projects' },
  { name: 'Machine learning', level: 4, note: '2 accepted papers' },
  { name: 'Computer vision', level: 4, note: 'YOLO, OpenCV projects' },
  { name: 'AWS & Docker', level: 3, note: 'AWS certified' },
];

export type DoorKey = 'web-development' | 'computer-vision' | 'ai-ml-research' | 'open-source';

export type Door = { key: DoorKey; plate: string; color: string; title: string; tagline: string; points: string[] };

/** The four doors. `tagline` and `points` show beside a door when you hover it. */
export const doors: Door[] = [
  {
    key: 'web-development',
    plate: 'Web Development',
    color: '#1a2744',
    title: 'Web Development',
    tagline: 'Full-stack, database to dashboard',
    points: ['FastAPI and Python back ends', 'React and Next.js front ends', 'SQL Server and T-SQL in production', 'Roles, secure sessions and audit trails', 'Offline-first PWA that syncs later'],
  },
  {
    key: 'computer-vision',
    plate: 'Computer Vision',
    color: '#2d1a3a',
    title: 'Computer Vision',
    tagline: 'Cameras that count, track and read',
    points: ['Vehicle detection with YOLOv8', 'Tracking across frames with ByteTrack', 'Licence-plate reading with two OCR engines', 'Image classification by transfer learning', 'Live results over WebSockets'],
  },
  {
    key: 'ai-ml-research',
    plate: 'AI/ML Research',
    color: '#2a3d2e',
    title: 'AI/ML Research',
    tagline: 'Flood-risk ML, peer reviewed',
    points: ['Rainfall, terrain and satellite radar data', 'LightGBM, chosen with AutoML', '82.7% F1 and 89.2% ROC AUC', 'Checked against UNOSAT flood maps', 'Two papers accepted in 2026'],
  },
  {
    key: 'open-source',
    plate: 'Open Source',
    color: '#5c2a1a',
    title: 'Open Source',
    tagline: 'Read it, run it, fork it',
    points: ['Flood-risk pipeline and dashboard', 'Traffic monitor, with Docker setup', 'Crypto ETL and analytics', 'Flower classifier notebooks', 'The code for this website'],
  },
];

export type Mockup =
  | { kind: 'demo'; demo: 'flood' | 'traffic' | 'crypto' | 'flower'; url: string }
  | { kind: 'image'; src: string; alt: string; url: string }
  | { kind: 'chat' }
  | { kind: 'invoice' }
  | { kind: 'papers' };

export type Project = {
  id: string;
  category: string;
  name: string;
  type: string;
  description: string;
  tags: string[];
  bullets: { text: string; href?: string }[];
  mockup: Mockup;
};

export const galleries: Record<DoorKey, { title: string; subtitle: string; projects: Project[] }> = {
  'web-development': {
    title: 'Web Development',
    subtitle:
      'Full-stack products on FastAPI, React and SQL Server: a school management SaaS I built on my own, and production features used by real HR and finance teams.',
    projects: [
      {
        id: 'qora',
        category: 'SaaS product · built solo',
        name: 'QORA',
        type: 'Full-stack · FastAPI · React · SQL Server',
        description:
          'A school management system that runs many schools from one installation: students, fees, attendance, exams, timetables, staff and payroll. Every query is scoped to one school, so no school can see another’s data. Teachers can mark attendance with no internet; it syncs when the connection comes back.',
        tags: ['FastAPI', 'SQLAlchemy', 'SQL Server', 'React', 'IndexedDB', 'PWA', 'Sentry', 'Docker'],
        bullets: [
          { text: '200+ API endpoints, 8 user roles with screen-level permissions' },
          { text: 'Offline attendance saved on the device, synced one class at a time, no duplicates' },
          { text: 'AI help assistant that answers “how do I…” from a written guide and refuses live-data questions' },
          { text: '15-minute sliding sessions in HTTP-only cookies, CSRF protection, login lockout, audit trail' },
          { text: 'Private code — demo on request' },
        ],
        mockup: { kind: 'image', src: '/img/qora-landing.webp', alt: 'QORA landing page', url: 'qora · school management' },
      },
      {
        id: 'hr-chatbot',
        category: 'Production feature · gulfHR',
        name: 'Secure HR Chatbot',
        type: 'LLM · FastAPI · React · T-SQL',
        description:
          'A Gemini-powered assistant inside an HR system that answers employees’ questions about their leave balance, leave history and profile. The model never writes SQL: it only picks the intent, and the backend runs allow-listed, parameterised queries bound to the signed-in employee.',
        tags: ['Gemini API', 'FastAPI', 'React', 'T-SQL', 'SQL Server'],
        bullets: [
          { text: 'Injection-resistant by design: the LLM classifies, the backend decides' },
          { text: 'Client work: shown as an illustration, details kept general' },
        ],
        mockup: { kind: 'chat' },
      },
      {
        id: 'crypto',
        category: 'Data platform',
        name: 'Crypto Analytics',
        type: 'ETL · FastAPI · Next.js · T-SQL',
        description:
          'A scheduled pipeline pulls live data from several crypto APIs into SQL Server, with back-off for rate limits. T-SQL analytics are served through FastAPI to a Next.js and Recharts dashboard, and an AutoML step picks the best buy-signal model.',
        tags: ['APScheduler', 'SQL Server', 'FastAPI', 'Next.js', 'Recharts', 'PyCaret'],
        bullets: [{ text: 'Read the code on GitHub', href: 'https://github.com/Muneeb759/Real-Time-Crypto-Analytics' }],
        mockup: { kind: 'demo', demo: 'crypto', url: 'crypto-analytics · live simulation' },
      },
      {
        id: 'sap-portal',
        category: 'Client work · SuperNova Solutions',
        name: 'SAP B1 Portal & e-Invoicing',
        type: 'SAP Business One · ASP.NET · React · Node.js',
        description:
          'SAP Business One add-ons and a custom web portal for business clients, plus an integration with Pakistan’s FBR e-invoicing system for tax compliance. Advanced T-SQL for reporting and automated business rules.',
        tags: ['SAP Business One SDK', 'ASP.NET', 'React', 'Node.js', 'T-SQL'],
        bullets: [
          { text: 'FBR e-invoicing integration for Pakistani tax compliance' },
          { text: 'Client work: shown as an illustration' },
        ],
        mockup: { kind: 'invoice' },
      },
    ],
  },
  'computer-vision': {
    title: 'Computer Vision',
    subtitle:
      'Models that look at video and images and turn them into numbers: vehicles tracked across frames, plates read in real time, flowers named from a photo.',
    projects: [
      {
        id: 'traffic',
        category: 'Real-time vision system',
        name: 'Smart City Traffic Monitor',
        type: 'YOLOv8 · ByteTrack · OCR · FastAPI',
        description:
          'Detects and tracks vehicles in video, keeps each car’s ID across frames, counts line crossings and reads licence plates. Results stream from a FastAPI backend to a React dashboard over WebSockets and are stored in SQL Server.',
        tags: ['YOLOv8', 'ByteTrack', 'EasyOCR', 'Tesseract', 'FastAPI', 'WebSockets', 'Docker'],
        bullets: [
          { text: 'Ensemble plate finder (fine-tuned YOLO, Haar fallback) feeding two OCR engines' },
          { text: 'Read the code on GitHub', href: 'https://github.com/Muneeb759/E-Ticket-System-using-YOLO' },
        ],
        mockup: { kind: 'demo', demo: 'traffic', url: 'traffic-monitor · cam 03' },
      },
      {
        id: 'flower',
        category: 'Deep learning',
        name: 'Flower Species Classifier',
        type: 'TensorFlow · Xception · CNN',
        description:
          'A 17-class image classifier. I started with a hand-built CNN to measure the baseline, then moved to Xception transfer learning with augmentation, dropout and early stopping, reaching about 94% test accuracy.',
        tags: ['TensorFlow/Keras', 'Xception', 'CNN', 'Python'],
        bullets: [
          { text: 'Read the code on GitHub', href: 'https://github.com/Muneeb759/Flower-Classification-with-17-class-identification' },
        ],
        mockup: { kind: 'demo', demo: 'flower', url: 'flower-classifier · softmax' },
      },
    ],
  },
  'ai-ml-research': {
    title: 'AI/ML Research',
    subtitle:
      'Geospatial machine learning for flood risk in Sindh — research that went through peer review and was accepted at two venues in 2026.',
    projects: [
      {
        id: 'floodsight',
        category: 'Final-year project · 2 papers',
        name: 'FloodSight',
        type: 'Geospatial ML · LightGBM · Python',
        description:
          'Predicts urban flood risk for 98 grid cells across 14 cities by combining NASA IMERG rainfall, Copernicus DEM terrain and Sentinel-1 satellite radar. 82.7% F1 and 89.2% ROC AUC, validated against UNOSAT flood extents. Built with Serena Khan.',
        tags: ['Python', 'LightGBM', 'PyCaret', 'Sentinel-1 SAR', 'Copernicus DEM', 'NASA IMERG', 'Folium'],
        bullets: [
          { text: 'Features engineered from 36,000+ daily records; SMOTE and 5-fold stratified cross-validation' },
          { text: 'Read the code on GitHub', href: 'https://github.com/Muneeb759/FloodSight' },
        ],
        mockup: { kind: 'demo', demo: 'flood', url: 'floodsight · risk grid' },
      },
      {
        id: 'papers',
        category: 'Publications',
        name: 'Two papers, accepted',
        type: 'Serena Khan, Muhammad Muneeb · 2026',
        description:
          'FloodSight: An AI-Driven Urban Flood Early Warning & Risk Mapping System for Sindh — DSSE Research Symposium, Habib University. FloodSight: An AI Flood Monitoring System — 8th International Conference on Energy, Environment & Sustainable Development (EESD 2026), Mehran University.',
        tags: ['Remote sensing', 'Machine learning', 'Flood risk', 'Sindh'],
        bullets: [
          { text: 'DSSE Research Symposium, Habib University — accepted 2026' },
          { text: 'EESD 2026, Mehran University — accepted 2026' },
        ],
        mockup: { kind: 'papers' },
      },
    ],
  },
  'open-source': {
    title: 'Open Source',
    subtitle: 'Public code you can read, run and fork — every repository behind the projects on this site.',
    projects: [
      {
        id: 'oss-floodsight',
        category: 'Public repository',
        name: 'FloodSight',
        type: 'Python · Jupyter',
        description:
          'The full flood-risk pipeline: feature engineering from rainfall, terrain and radar data, model training and the Folium risk dashboard.',
        tags: ['Python', 'LightGBM', 'Geospatial'],
        bullets: [{ text: 'github.com/Muneeb759/FloodSight', href: 'https://github.com/Muneeb759/FloodSight' }],
        mockup: { kind: 'image', src: '/img/floodsight_dashboard.webp', alt: 'FloodSight risk dashboard', url: 'github.com/Muneeb759/FloodSight' },
      },
      {
        id: 'oss-traffic',
        category: 'Public repository',
        name: 'E-Ticket System (YOLO)',
        type: 'Python · FastAPI · React',
        description: 'The traffic monitor: detection, tracking, plate OCR, the FastAPI backend and the React dashboard, with Docker setup.',
        tags: ['YOLOv8', 'FastAPI', 'React', 'Docker'],
        bullets: [
          { text: 'github.com/Muneeb759/E-Ticket-System-using-YOLO', href: 'https://github.com/Muneeb759/E-Ticket-System-using-YOLO' },
        ],
        mockup: { kind: 'image', src: '/img/traffic_monitor.webp', alt: 'Traffic monitor dashboard', url: 'github.com/Muneeb759/E-Ticket-System-using-YOLO' },
      },
      {
        id: 'oss-crypto',
        category: 'Public repository',
        name: 'Real-Time Crypto Analytics',
        type: 'Python · T-SQL · Next.js',
        description: 'The ETL scheduler, T-SQL analytics, AutoML advisor and the Next.js dashboard.',
        tags: ['FastAPI', 'PyCaret', 'SQL Server', 'Next.js'],
        bullets: [
          { text: 'github.com/Muneeb759/Real-Time-Crypto-Analytics', href: 'https://github.com/Muneeb759/Real-Time-Crypto-Analytics' },
        ],
        mockup: { kind: 'image', src: '/img/crypto_analytics.webp', alt: 'Crypto analytics dashboard', url: 'github.com/Muneeb759/Real-Time-Crypto-Analytics' },
      },
      {
        id: 'oss-flower',
        category: 'Public repository',
        name: 'Flower Classification',
        type: 'Python · TensorFlow',
        description: 'The 17-class classifier notebooks: CNN baseline, Xception transfer learning and evaluation.',
        tags: ['TensorFlow', 'Keras', 'Xception'],
        bullets: [
          {
            text: 'github.com/Muneeb759/Flower-Classification-with-17-class-identification',
            href: 'https://github.com/Muneeb759/Flower-Classification-with-17-class-identification',
          },
        ],
        mockup: { kind: 'image', src: '/img/flower_classification.webp', alt: 'Flower classifier output', url: 'github.com/Muneeb759/Flower-Classification…' },
      },
      {
        id: 'oss-portfolio',
        category: 'Public repository · MIT licence',
        name: 'This portfolio',
        type: 'Next.js · TypeScript · GSAP',
        description: 'The site you are on: Next.js static export, GSAP scroll animations, live project simulations and the door transitions.',
        tags: ['Next.js', 'TypeScript', 'GSAP', 'Tailwind CSS'],
        bullets: [
          { text: 'github.com/Muneeb759/portfolio-muneeb', href: 'https://github.com/Muneeb759/portfolio-muneeb' },
        ],
        mockup: { kind: 'image', src: '/img/portfolio.webp', alt: 'This portfolio’s home page', url: 'github.com/Muneeb759/portfolio-muneeb' },
      },
    ],
  },
};

/** Clothesline gallery on the home page: real screenshots, one colour per project. */
export const snapshots = [
  { project: 'QORA', bg: '#e8e0d8', bgDark: '#2a2520', images: ['/img/qora-landing.webp', '/img/qora-login.webp'] },
  { project: 'FloodSight', bg: '#d9e2dc', bgDark: '#1d2923', images: ['/img/floodsight_dashboard.webp'] },
  { project: 'Traffic Monitor', bg: '#e8d5d0', bgDark: '#2d2120', images: ['/img/traffic_monitor.webp'] },
  { project: 'Crypto Analytics', bg: '#d8dde8', bgDark: '#1e2230', images: ['/img/crypto_analytics.webp'] },
  { project: 'Flower Classifier', bg: '#e6e2cf', bgDark: '#29271a', images: ['/img/flower_classification.webp'] },
];

/** My Story, newest first (scrolling down goes back in time). */
export const story = [
  {
    year: '2026',
    range: 'Nov 2026',
    title: 'Graduated, with two papers',
    place: 'BS Computer Science · Dawood University of Engineering & Technology',
    points: ['FloodSight accepted at the DSSE Research Symposium and EESD 2026'],
  },
  {
    year: '2026',
    range: '2026',
    title: 'Built QORA on my own',
    place: 'School management SaaS · FastAPI, React, SQL Server',
    points: ['Multi-school, 8 roles, offline attendance, AI help assistant'],
  },
  {
    year: '2025',
    range: 'Oct 2025 — Now',
    title: 'Software Developer, gulfHR',
    place: 'HR & payroll software, UAE · Remote',
    points: ['End-to-end HRMS projects for international clients; a secure LLM chatbot'],
  },
  {
    year: '2025',
    range: 'May 2025',
    title: 'AWS Certified Solutions Architect',
    place: 'Amazon Web Services · Associate',
    points: ['Plus Google Advanced Data Analytics and Google AI Essentials (2024)'],
  },
  {
    year: '2024',
    range: 'Oct 2024 — Sep 2025',
    title: 'Jr. Software Developer, SuperNova',
    place: 'SAP Business One partner · Karachi',
    points: ['SAP B1 add-ons, a custom web portal and FBR e-invoicing'],
  },
  {
    year: '2022',
    range: '2022',
    title: 'Started Computer Science',
    place: 'Dawood University of Engineering & Technology · Karachi',
    points: ['Where FloodSight began as a final-year project'],
  },
];

export const hireSteps = {
  type: ['Website', 'Web App / SaaS', 'AI / ML Tool', 'API / Backend', 'Other'],
  budget: ['< $500', '$500–$2k', '$2k–$5k', '$5k+', 'Let’s discuss'],
  timeline: ['ASAP', '1–4 weeks', '1–3 months', 'Flexible'],
};
