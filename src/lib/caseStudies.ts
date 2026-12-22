/**
 * Project pages at /work/<slug>/. Each number comes from the project's own repository
 * (README, notebooks or saved outputs). Keep the limits next to the results.
 */
export type CaseStudy = {
  slug: string;
  /** short name for menus and breadcrumbs */
  name: string;
  /** the <title>; the site name is added after it */
  title: string;
  description: string;
  h1: string[];
  intro: string;
  image: { src: string; alt: string; width: number; height: number; caption: string };
  share?: { url: string; alt: string };
  facts: { value: string; label: string }[];
  sections: { heading: string; body?: string[]; list?: string[] }[];
  tags: string[];
  repo?: string;
  updated: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'floodsight',
    name: 'FloodSight',
    title: 'FloodSight: Flood Risk ML for Sindh',
    description:
      'How FloodSight scores urban flood risk in 14 cities of Sindh, Pakistan, with NASA rainfall data, terrain and LightGBM: method, results and limits.',
    h1: ['FloodSight: flood risk', 'for 14 cities in Sindh.'],
    intro:
      'FloodSight turns satellite rainfall and terrain data into a daily flood-risk score for 98 grid cells across 14 cities in Sindh, Pakistan. It was our final-year project at Dawood University, built with Serena Khan, and two papers about it were accepted in 2026.',
    image: {
      src: '/img/floodsight-unosat-validation.webp',
      alt: 'Four charts comparing FloodSight predictions with the UNOSAT flood map of 30–31 August 2022: confusion matrix, map of Sindh, probability histogram and agreement by city',
      width: 1400,
      height: 1256,
      caption: 'FloodSight predictions against the UNOSAT flood map for 30–31 August 2022. Figure from the project repository.',
    },
    share: { url: '/og/floodsight.jpg', alt: 'FloodSight terrain maps of 98 urban grid cells in Sindh' },
    facts: [
      { value: '98', label: 'grid cells in 14 cities' },
      { value: '36,064', label: 'daily records, 2015–2022' },
      { value: '82.7%', label: 'F1 on heavy-rain days, 2022' },
      { value: '26 of 33', label: 'cells on the UNOSAT flood map found' },
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Sindh has no dense network of rain gauges, so there is little ground data to warn a city before its streets fill with water. NASA’s IMERG satellites measure rainfall over the whole province every 30 minutes, on a grid of roughly 10 km. FloodSight asks how far that free data can go.',
        ],
      },
      {
        heading: 'How it works',
        list: [
          'Rainfall: peak intensity, daily total, and 3-day and 7-day totals from NASA GPM IMERG',
          'Terrain: height, roughness and slope from the 30 m Copernicus elevation model',
          'Data: July to September of 2015, 2018, 2020 and 2022, one row per cell per day',
          'Model: LightGBM, picked by comparing classifiers with PyCaret, with SMOTE for the uneven classes',
          'Test: the whole of 2022 was kept out of training',
          'Output: a Folium map with risk levels, flood extents, hospitals and schools',
        ],
      },
      {
        heading: 'Results',
        body: [
          'On the 2022 test year the model reached 82.7% F1 and 89.2% ROC AUC. In that test, a “flood day” means rain above 5 mm per hour was measured somewhere in the urban grid. The score shows how well the model picks out heavy-rain days. It is not a score against recorded floods.',
          'The harder check uses the UNOSAT satellite flood map for 30–31 August 2022. The model flagged 26 of the 33 flooded cells (79% recall). It also flagged 22 cells that were dry (54% precision), which gives an F1 of 0.64.',
        ],
      },
      {
        heading: 'What it can’t do yet',
        list: [
          'All 98 cells share one label per day, so the terrain data adds little during training',
          'A 10 km cell cannot say which neighbourhood will flood',
          'There is no model of drains or rivers',
          'The dashboard shows 2022 data, not a live feed',
          'Sentinel-1 radar is used to map flood extent, not to train the model',
        ],
      },
    ],
    tags: ['Python', 'LightGBM', 'PyCaret', 'NASA IMERG', 'Copernicus DEM', 'Sentinel-1 SAR', 'Folium'],
    repo: 'https://github.com/Muneeb759/FloodSight',
    updated: '2026-12-22',
  },
  {
    slug: 'qora-school-management-system',
    name: 'QORA',
    title: 'QORA: School Management System',
    description:
      'QORA is a multi-school management system built with FastAPI, React and SQL Server. It covers fees, exams, payroll and attendance that works offline.',
    h1: ['QORA: one system', 'for many schools.'],
    intro:
      'QORA replaces a school’s registers and Excel sheets with one system for students, fees, attendance, exams, timetables, staff and payroll. One installation serves many schools, and each school sees only its own data.',
    image: {
      src: '/img/qora-landing.webp',
      alt: 'QORA home page with the headline “Run your whole school from one screen, even when the internet goes down” and a school dashboard',
      width: 1280,
      height: 800,
      caption: 'The QORA landing page. The figures on the dashboard are sample data.',
    },
    share: { url: '/og/qora.jpg', alt: 'QORA school management system home page' },
    facts: [
      { value: '200+', label: 'API endpoints' },
      { value: '8', label: 'user roles' },
      { value: 'Offline', label: 'attendance that syncs later' },
      { value: '15 min', label: 'sliding login sessions' },
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Many schools still run on paper registers and separate Excel files. When the internet drops in the middle of a school day, web-only software stops too, and teachers go back to paper.',
        ],
      },
      {
        heading: 'Attendance without internet',
        body: [
          'Teachers mark attendance on their own device and QORA saves it there with IndexedDB. When the connection returns, it syncs one class at a time and does not create duplicates.',
        ],
      },
      {
        heading: 'Keeping schools apart',
        body: ['Every query is tied to one school, so no school can read another’s records. On top of that:'],
        list: [
          'Eight roles, with permissions set screen by screen',
          'Sessions kept in HTTP-only cookies, with CSRF protection',
          'Accounts lock after repeated failed logins',
          'An audit trail of who changed what',
        ],
      },
      {
        heading: 'A help assistant with limits',
        body: [
          'The built-in AI assistant answers “how do I…” questions from a written guide. It refuses questions about live school data, so it cannot leak a student’s record.',
        ],
      },
    ],
    tags: ['FastAPI', 'SQLAlchemy', 'SQL Server', 'React', 'IndexedDB', 'PWA', 'Sentry', 'Docker'],
    updated: '2026-12-22',
  },
  {
    slug: 'smart-city-traffic-monitor',
    name: 'Traffic Monitor',
    title: 'YOLOv8 Vehicle Tracking & Plate Reader',
    description:
      'A traffic monitor that tracks vehicles with YOLOv8 and ByteTrack, counts line crossings and reads number plates with EasyOCR and Tesseract.',
    h1: ['A traffic monitor that', 'tracks and reads plates.'],
    intro:
      'Smart City Traffic Monitor takes a traffic video, finds each vehicle, follows it from frame to frame and reads its number plate. Results stream live to a React dashboard and are saved in SQL Server.',
    image: {
      src: '/img/traffic_monitor.webp',
      alt: 'Concept art of a traffic monitoring dashboard with boxes drawn around vehicles on four road cameras',
      width: 960,
      height: 960,
      caption: 'Concept art, not a screenshot of the app. The code is on GitHub.',
    },
    facts: [
      { value: 'YOLOv8', label: 'vehicle detection' },
      { value: 'ByteTrack', label: 'one ID per vehicle' },
      { value: '2', label: 'OCR engines per plate' },
      { value: 'Live', label: 'video over WebSockets' },
    ],
    sections: [
      {
        heading: 'How it works',
        list: [
          'YOLOv8 finds vehicles in each frame',
          'ByteTrack gives each vehicle one ID and keeps it across frames',
          'A virtual line logs direction and speed when a vehicle crosses it',
          'A second stage finds the number plate, and two OCR engines read it',
          'FastAPI streams the video and results to the dashboard over WebSockets',
        ],
      },
      {
        heading: 'Why two OCR engines',
        body: [
          'Plates in traffic video are small, tilted and blurred. The system looks for them with fine-tuned YOLO models and falls back to a Haar cascade. EasyOCR and Tesseract both read the crop, and a confidence score with format checks decides which reading to keep.',
        ],
      },
      {
        heading: 'Running it',
        body: [
          'The whole system comes with a Docker setup: SQL Server in one container, and the React dashboard with the FastAPI backend in another. The repository README has the steps.',
        ],
      },
    ],
    tags: ['YOLOv8', 'ByteTrack', 'EasyOCR', 'Tesseract', 'OpenCV', 'FastAPI', 'React', 'SQL Server', 'Docker'],
    repo: 'https://github.com/Muneeb759/E-Ticket-System-using-YOLO',
    updated: '2026-12-22',
  },
  {
    slug: 'real-time-crypto-analytics',
    name: 'Crypto Analytics',
    title: 'Crypto ETL Pipeline with SQL Server',
    description:
      'A Python ETL pipeline that loads crypto market data into SQL Server every five minutes and serves it through FastAPI to a Next.js dashboard.',
    h1: ['A crypto data pipeline,', 'end to end.'],
    intro:
      'This project collects live crypto market data, stores it in SQL Server, analyses it with T-SQL and shows it on a Next.js dashboard. A machine learning step then suggests a buy or don’t-buy signal for a chosen coin.',
    image: {
      src: '/img/crypto_analytics.webp',
      alt: 'Concept art of a crypto dashboard with a price chart, trading signals and an order book',
      width: 960,
      height: 960,
      caption: 'Concept art, not a screenshot of the app. The code is on GitHub.',
    },
    facts: [
      { value: '5 min', label: 'between data loads' },
      { value: 'T-SQL', label: 'analytics in the database' },
      { value: 'AutoML', label: 'picks the model' },
      { value: '60 s', label: 'dashboard refresh' },
    ],
    sections: [
      {
        heading: 'How the data moves',
        list: [
          'APScheduler starts a run every five minutes',
          'Market data comes from CoinGecko, and the Fear & Greed index from Alternative.me',
          'If an API says “too many requests”, the job waits longer before each retry',
          'Rows are bulk-loaded into SQL Server, and a unique index skips duplicates',
          'FastAPI serves the results to a Next.js dashboard built with Recharts',
        ],
      },
      {
        heading: 'Analytics in the database',
        body: [
          'Rankings, daily moves and history are worked out in SQL Server with T-SQL common table expressions. The work happens next to the data, so the API stays small.',
        ],
      },
      {
        heading: 'The buy signal',
        body: [
          'PyCaret compares several models on the stored history. It keeps the best classifier by F1 for the signal and the best regressor by RMSE for the expected price. If PyCaret is not installed, a simple rule-based method takes over.',
          'It is a learning project, not financial advice.',
        ],
      },
    ],
    tags: ['Python', 'APScheduler', 'SQL Server', 'T-SQL', 'FastAPI', 'Next.js', 'Recharts', 'PyCaret'],
    repo: 'https://github.com/Muneeb759/Real-Time-Crypto-Analytics',
    updated: '2026-12-22',
  },
  {
    slug: 'flower-classification',
    name: 'Flower Classifier',
    title: 'Flower Classification with Xception',
    description:
      'An image classifier for 17 flower species in TensorFlow: a CNN built from scratch, then Xception transfer learning, with the results compared.',
    h1: ['17 flower species,', 'one image classifier.'],
    intro:
      'This project names a flower from a photo, choosing between 17 species. I built a small network from scratch first, then switched to transfer learning with Xception to see how much a pre-trained model helps.',
    image: {
      src: '/img/flower-classifier-training-curves.webp',
      alt: 'Accuracy and loss curves for the Xception flower classifier over 24 training epochs',
      width: 1280,
      height: 800,
      caption: 'Training and validation curves for the Xception model, from the project notebook.',
    },
    share: { url: '/og/flower-classification.jpg', alt: 'Training curves of the Xception flower classifier' },
    facts: [
      { value: '17', label: 'flower species' },
      { value: '1,190', label: 'training images' },
      { value: '85%', label: 'on 136 validation images' },
      { value: '94%', label: 'on 34 test images' },
    ],
    sections: [
      {
        heading: 'Starting from scratch',
        body: [
          'The first model was a small convolutional network trained only on these photos. It reached 77% accuracy on the training images but about 61% on new ones. With around 70 photos per species, there was not enough data to learn from zero.',
        ],
      },
      {
        heading: 'Moving to transfer learning',
        body: ['Xception already knows edges, textures and shapes from ImageNet, so only the last layers had to learn flowers.'],
        list: [
          'Images resized to 180 × 180 pixels',
          'Random flips, rotations and zooms to stretch a small dataset',
          'Dropout of 0.5 against overfitting',
          'Training stops when validation loss stops improving',
        ],
      },
      {
        heading: 'Results',
        body: [
          'The Xception model reached about 85% on 136 validation images and 94% on a separate test set. That test set has only 34 images, so two or three photos can move the score by several points. The validation figure is the safer one to quote.',
        ],
      },
    ],
    tags: ['Python', 'TensorFlow', 'Keras', 'Xception', 'Transfer learning', 'CNN'],
    repo: 'https://github.com/Muneeb759/Flower-Classification-with-17-class-identification',
    updated: '2026-12-22',
  },
];
