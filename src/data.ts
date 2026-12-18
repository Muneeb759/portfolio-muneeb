import floodImg from './assets/floodsight_dashboard.jpg';
import trafficImg from './assets/traffic_monitor.jpg';
import cryptoImg from './assets/crypto_analytics.jpg';
import flowerImg from './assets/flower_classification.jpg';

export const profile = {
  name: 'Muhammad Muneeb',
  email: 'muneebameer2004@gmail.com',
  github: 'https://github.com/Muneeb759',
  linkedin: 'https://www.linkedin.com/in/muhammad-muneeb19/',
  linktree: 'https://linktr.ee/muneeb19',
  instagram: 'https://www.instagram.com/m_muneeb._/',
  credly: 'https://www.credly.com/users/m.muneeb',
  resume: 'https://drive.google.com/file/d/1iYwEPNzarmzpZ3PReb-GdzHRPG_a2r5H/view',
};

export type DemoKind = 'flood' | 'traffic' | 'crypto' | 'flower';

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
  {
    id: 'flower',
    tag: 'Deep learning',
    title: 'Flower Species Classifier',
    subtitle: '17 classes, custom CNN → Xception',
    summary:
      'A 17-class image classifier that moved from a custom CNN to Xception transfer learning, with augmentation, dropout and early stopping.',
    points: [
      'Started from a hand-built CNN baseline to measure what transfer learning adds.',
      'Augmentation, dropout and early stopping to keep the model from over-fitting.',
    ],
    metrics: [
      { value: '~94%', label: 'test accuracy' },
      { value: '17', label: 'classes' },
    ],
    stack: ['TensorFlow/Keras', 'Xception', 'CNN', 'Python'],
    repo: 'https://github.com/Muneeb759/Flower-Classification-with-17-class-identification',
    image: flowerImg,
    demo: 'flower',
  },
];

export type LogEntry = {
  year: string;
  period: string;
  role: string;
  org: string;
  place: string;
  points: string[];
};

/** Newest first. */
export const trainingLog: LogEntry[] = [
  {
    year: '2025',
    period: 'Oct 2025 — now',
    role: 'Software Developer',
    org: 'gulfHR (HRMS, UAE)',
    place: 'Remote',
    points: [
      'Own HRMS projects end to end for international clients: requirements, build, testing, go-live and support.',
      'Built a Gemini-powered HR chatbot (FastAPI + React) that answers questions about leave balance, leave history and profile.',
      'Made it injection-resistant: the LLM only classifies intent; the backend runs allow-listed, parameterised SQL bound to the signed-in employee.',
      'T-SQL and Python data work across payroll, leave, performance and onboarding; client communication and training.',
    ],
  },
  {
    year: '2024',
    period: 'Oct 2024 — Sep 2025',
    role: 'Jr. Software Developer',
    org: 'SuperNova Solutions',
    place: 'Karachi',
    points: [
      'Built SAP Business One add-ons and a custom web portal (React, ASP.NET, Node.js).',
      'Integrated FBR e-invoicing for Pakistani tax compliance.',
      'Advanced T-SQL for reporting and automated business logic; on-site client support.',
    ],
  },
  {
    year: '2022',
    period: '2022 — Nov 2026',
    role: 'BS Computer Science',
    org: 'Dawood University of Engineering & Technology',
    place: 'Karachi',
    points: [
      'Graduated November 2026.',
      'Final-year project FloodSight accepted at the DSSE Research Symposium (Habib University) and EESD 2026 (Mehran University).',
    ],
  },
];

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
