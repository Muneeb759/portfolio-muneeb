import floodImg from './assets/floodsight_dashboard.webp';
import trafficImg from './assets/traffic_monitor.webp';
import cryptoImg from './assets/crypto_analytics.webp';

export const profile = {
  name: 'Muhammad Muneeb',
  email: 'muneebameer2004@gmail.com',
  github: 'https://github.com/Muneeb759',
  linkedin: 'https://www.linkedin.com/in/muhammad-muneeb19/',
  credly: 'https://www.credly.com/users/m.muneeb',
  resume: 'https://drive.google.com/file/d/1iYwEPNzarmzpZ3PReb-GdzHRPG_a2r5H/view',
};

export type DemoKind = 'flood' | 'traffic' | 'crypto';

export type Project = {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  summary: string;
  points: string[];
  metrics: { value: string; label: string }[];
  stack: string[];
  repo: string;
  image: string;
  demo: DemoKind;
};

/** The three strongest projects, shown with a live demo each. */
export const projects: Project[] = [
  {
    id: 'floodsight',
    tag: 'Final-year project · 2 papers',
    title: 'FloodSight',
    subtitle: 'Urban flood-risk ML system for Sindh',
    summary:
      'A geospatial ML pipeline that fuses NASA IMERG rainfall, Copernicus DEM terrain and Sentinel-1 SAR to predict flood risk for 98 grid cells across 14 cities.',
    points: [
      'Engineered rainfall and terrain features from 36,000+ daily records.',
      'LightGBM chosen with PyCaret AutoML, SMOTE and 5-fold stratified cross-validation.',
      'Validated against UNOSAT Sentinel-1 flood extents; Folium dashboard layers risk, flood extent and infrastructure.',
    ],
    metrics: [
      { value: '82.7%', label: 'F1 score' },
      { value: '89.2%', label: 'ROC AUC' },
      { value: '98', label: 'grid cells' },
    ],
    stack: ['Python', 'LightGBM', 'PyCaret', 'Sentinel-1 SAR', 'Copernicus DEM', 'Folium'],
    repo: 'https://github.com/Muneeb759/FloodSight',
    image: floodImg,
    demo: 'flood',
  },
  {
    id: 'traffic',
    tag: 'Computer vision',
    title: 'Smart City Traffic Monitor',
    subtitle: 'Vehicle tracking & licence-plate recognition',
    summary:
      'Detects and tracks vehicles in video and reads plates in real time, streaming results from a FastAPI backend to a React dashboard over WebSockets.',
    points: [
      'YOLOv8 + ByteTrack tracking with persistent IDs and line-crossing counts.',
      'Ensemble plate pipeline (fine-tuned YOLO, Haar fallback) feeding dual OCR: EasyOCR + Tesseract.',
      'Detections persisted to SQL Server; whole stack containerised with Docker.',
    ],
    metrics: [
      { value: 'Real-time', label: 'WebSocket stream' },
      { value: '2×', label: 'OCR engines' },
      { value: 'IDs', label: 'kept across frames' },
    ],
    stack: ['YOLOv8', 'ByteTrack', 'EasyOCR', 'Tesseract', 'FastAPI', 'React', 'SQL Server', 'Docker'],
    repo: 'https://github.com/Muneeb759/E-Ticket-System-using-YOLO',
    image: trafficImg,
    demo: 'traffic',
  },
  {
    id: 'crypto',
    tag: 'Data & ML platform',
    title: 'Crypto Analytics & AutoML Advisor',
    subtitle: 'Live ETL, T-SQL analytics and auto-selected models',
    summary:
      'A scheduled ETL pipeline pulls live data from several crypto APIs into SQL Server; an AutoML engine picks the best buy-signal classifier and price regressor.',
    points: [
      'APScheduler ETL with back-off rate-limit handling, T-SQL CTE analytics exposed through FastAPI.',
      'PyCaret selects the best classifier (F1) and regressor (RMSE) with 5-fold cross-validation.',
      'Served to a Next.js + Recharts dashboard; Docker and AWS deployment in progress.',
    ],
    metrics: [
      { value: 'Live', label: 'multi-API ingest' },
      { value: '5-fold', label: 'cross-validation' },
      { value: '2', label: 'auto-selected models' },
    ],
    stack: ['FastAPI', 'PyCaret', 'APScheduler', 'SQL Server', 'Next.js', 'Recharts'],
    repo: 'https://github.com/Muneeb759/Real-Time-Crypto-Analytics',
    image: cryptoImg,
    demo: 'crypto',
  },
];

/** Smaller projects listed under the selected three. */
export const moreProjects = [
  {
    title: 'Flower Species Classifier',
    summary: '17-class image classifier: a custom CNN baseline, then Xception transfer learning. About 94% test accuracy.',
    stack: ['TensorFlow/Keras', 'Xception'],
    repo: 'https://github.com/Muneeb759/Flower-Classification-with-17-class-identification',
  },
];

export type Job = {
  role: string;
  org: string;
  orgNote: string;
  period: string;
  place: string;
  current?: boolean;
  responsibilities: string[];
  built: string[];
  stack: string[];
};

/** Newest first. */
export const experience: Job[] = [
  {
    role: 'Software Developer',
    org: 'gulfHR',
    orgNote: 'HR & payroll software, UAE',
    period: 'Oct 2025 — Present',
    place: 'Remote',
    current: true,
    responsibilities: [
      'Own HRMS projects end to end for international clients: requirements, build, testing, go-live and support.',
      'T-SQL and Python data work across payroll, leave, performance and onboarding.',
      'Client communication and user training.',
    ],
    built: [
      'A Gemini-powered HR chatbot (FastAPI + React) that answers employee questions about leave balance, leave history and profile.',
      'Made it injection-resistant: the LLM only classifies intent; the backend runs allow-listed, parameterised SQL bound to the signed-in employee.',
    ],
    stack: ['T-SQL', 'SQL Server', 'Python', 'FastAPI', 'React', 'Gemini API'],
  },
  {
    role: 'Jr. Software Developer',
    org: 'SuperNova Solutions',
    orgNote: 'SAP Business One partner',
    period: 'Oct 2024 — Sep 2025',
    place: 'Karachi',
    responsibilities: [
      'Built SAP Business One add-ons and a custom web portal.',
      'Advanced T-SQL for reporting and automated business logic.',
      'On-site client support.',
    ],
    built: ['FBR e-invoicing integration for Pakistani tax compliance.'],
    stack: ['SAP Business One SDK', 'T-SQL', 'SQL Server', 'ASP.NET', 'React', 'Node.js'],
  },
];

export const education = {
  degree: 'BS Computer Science',
  school: 'Dawood University of Engineering & Technology',
  place: 'Karachi',
  period: '2022 — 2026',
  note: 'Graduated November 2026.',
  project:
    'Final-year project FloodSight, accepted at the DSSE Research Symposium (Habib University) and EESD 2026 (Mehran University).',
};

export const papers = [
  {
    title:
      'FloodSight: An AI-Driven Urban Flood Early Warning & Risk Mapping System for Sindh Using Remote Sensing & Machine Learning',
    authors: 'Serena Khan, Muhammad Muneeb',
    venue: 'DSSE Research Symposium, Habib University',
    year: '2026',
    note: 'An ML and geospatial framework combining Copernicus DEM, Sentinel-1 SAR and NASA IMERG to predict urban flood-risk levels across cities in Sindh.',
  },
  {
    title: 'FloodSight: An AI Flood Monitoring System',
    authors: 'Serena Khan, Muhammad Muneeb',
    venue: "8th Int'l Conference on Energy, Environment & Sustainable Development (EESD 2026), Mehran University",
    year: '2026',
    note: 'A remote-sensing flood monitoring architecture using Sentinel-1 SAR and LightGBM to detect flood extents and estimate damage risk.',
  },
];

export const stack: { group: string; production: string[]; projects: string[] }[] = [
  {
    group: 'Machine learning & vision',
    production: ['Gemini API (LLM intent)', 'Python'],
    projects: ['YOLOv8 / v11', 'OpenCV', 'TensorFlow / Keras', 'scikit-learn', 'LightGBM', 'PyCaret', 'ByteTrack', 'EasyOCR', 'SHAP'],
  },
  {
    group: 'Data & geospatial',
    production: ['T-SQL / CTEs', 'SQL Server', 'pandas'],
    projects: ['NumPy', 'geopandas', 'rasterio / rioxarray', 'Sentinel-1 SAR', 'Copernicus DEM', 'NASA IMERG', 'Folium'],
  },
  {
    group: 'Engineering & deployment',
    production: ['FastAPI', 'React', 'ASP.NET', 'Node.js', 'SAP Business One SDK', 'Git'],
    projects: ['Next.js', 'WebSockets', 'SQLAlchemy', 'Docker', 'AWS', 'APScheduler'],
  },
];

export const certifications = [
  { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services' },
  { name: 'Google Advanced Data Analytics', issuer: 'Google' },
  { name: 'Google AI Essentials', issuer: 'Google' },
  { name: 'Introduction to Modern AI', issuer: 'Cisco' },
  { name: 'AI & Data Science', issuer: 'SMIT' },
  { name: 'React.js Developer', issuer: 'Udemy' },
];
