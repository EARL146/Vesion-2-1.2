/* ==========================================================================
   Single source of truth for every piece of portfolio content.
   Pages and components read from here, so edits happen in one place.
   ========================================================================== */
import {
  siCss,
  siDart,
  siExpress,
  siFlutter,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siMysql,
  siN8n,
  siYoutube,
  siFacebook,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPhpmyadmin,
  siReact,
  siSpringboot,
  siTypescript,
  siVite,
  siThreedotjs,
  siDotnet,
  siPython,
  siDocker,
  siPostgresql,
  siObsidian
} from 'simple-icons';

export const JAVA_LOGO = '/tech-logos/java.svg';
export const VSCODE_LOGO = '/tech-logos/vscode.svg';
export const OMNIROUTE_LOGO = '/tech-logos/omniroute.svg';
export const HERMES_LOGO = '/tech-logos/hermes.png';
export const TERMINAL_LOGO = '/tech-logos/terminal.svg';
export const ANTIGRAVITY_LOGO = '/tech-logos/antigravity.png';

export const PROFILE = {
  name: 'Earlnis Pajo',
  shortName: 'Earlnis Pajo',
  firstName: 'Earlnis',
  fullName: 'Earlnis Willan A. Pajo',
  handle: '@earl146',
  role: 'Owner of TesterScan.me',
  roleLong: 'Owner of TesterScan.me · BSIT Student',
  officialWebsite: 'https://testerscan.me/',
  officialOwnerUrl: 'https://testerscan.me/owner/',
  portfolioUrl: 'https://earlnis.dev/',
  school: 'Legacy Compostela College',
  location: 'Compostela, Davao de Oro',
  country: 'Philippines',
  timezone: 'Asia/Manila',
  email: 'earlypajo@gmail.com',
  gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=earlypajo@gmail.com&su=Inquiry%20via%20Earlnis%20Pajo%20Portfolio',
  github: 'https://github.com/EARL146',
  githubHandle: 'EARL146',
  linkedin: 'https://www.linkedin.com/in/earlnis-pajo-272840432',
  v1: 'https://earl146.github.io/svgportfolio',
  v1Repo: 'https://github.com/EARL146/svgportfolio',
  avatar: '/illustrations/rail-avatar.webp',
  avatarSmall: '/illustrations/rail-avatar-sm.webp',
  chatAvatar: '/illustrations/chat-avatar.webp',
  photo: '/portrait.jpg',
  mobilePhoto: '/illustrations/mobile-portrait-nobg.webp',
  photoDark: '/preview_on_dark.jpg',
  deskIllustration: '/illustrations/about-desk.webp',
  codingSince: 2025
};

export const HOME = {
  lines: ['Earlnis Willan A. Pajo', 'Owner of TesterScan.me'],
  title: 'Earlnis Pajo — Owner of TesterScan.me.',
  subtitle: 'Official personal portfolio of Earlnis Willan A. Pajo (also known as Earlnis Pajo), Owner of TesterScan.me. Explore real web platforms, backend systems, mobile apps, and verified credentials.',
  tagline: ['Earlnis Pajo', 'Owner of TesterScan.me']
};

/* "Daily drivers" strip on the home page */
export const TOOLS = [
  { name: 'Java 21', src: JAVA_LOGO },
  { name: 'Spring Boot', icon: siSpringboot },
  { name: 'Node.js', icon: siNodedotjs },
  { name: 'Express', icon: siExpress, mono: true },
  { name: 'MySQL', icon: siMysql },
  { name: 'Flutter', icon: siFlutter },
  { name: 'React', icon: siReact },
  { name: 'GitHub', icon: siGithub, mono: true },
  { name: 'VS Code', src: VSCODE_LOGO },
  { name: 'OmniRoute', src: OMNIROUTE_LOGO },
  { name: 'Hermes', src: HERMES_LOGO },
  { name: 'Obsidian', icon: siObsidian },
  { name: 'Terminal', src: TERMINAL_LOGO },
  { name: 'Antigravity', src: ANTIGRAVITY_LOGO }
];

export const STACK_ROWS = [
  [
    { name: 'Java 21', src: JAVA_LOGO },
    { name: 'Spring Boot', icon: siSpringboot },
    { name: 'Node.js', icon: siNodedotjs },
    { name: 'Express', icon: siExpress, mono: true },
    { name: 'PHP', icon: siPhp },
    { name: 'MySQL', icon: siMysql },
    { name: 'phpMyAdmin', icon: siPhpmyadmin }
  ],
  [
    { name: 'HTML5', icon: siHtml5 },
    { name: 'CSS3', icon: siCss },
    { name: 'JavaScript', icon: siJavascript },
    { name: 'TypeScript', icon: siTypescript },
    { name: 'React', icon: siReact },
    { name: 'Flutter', icon: siFlutter },
    { name: 'Dart', icon: siDart },
    { name: 'Git', icon: siGit }
  ]
];

export const PROJECTS = [
  {
    id: 'testerscan',
    title: 'TesterScan (testerscan.me)',
    subtitle: 'Official platform owned by Earlnis Pajo',
    category: 'Official Platform',
    image: '/tech-logos/testerscan.svg',
    imageAlt: 'TesterScan official shield logo — website security assessment platform owned by Earlnis Willan A. Pajo',
    github: 'https://github.com/EARL146/TesterScanner-',
    liveDemo: 'https://testerscan.me/',
    tech: ['React', 'Cloudflare Workers', 'D1 SQLite', 'HTTPS & DNS'],
    icons: [siReact, siVite, siNodedotjs],
    summary:
      'TesterScan (https://testerscan.me/) is a read-only public website security configuration assessment platform officially owned by Earlnis Willan A. Pajo (Earlnis Pajo).',
    bullets: [
      'Official platform owned by Earlnis Willan A. Pajo (Owner of TesterScan.me).',
      'Inspects public HTTPS transport, HTTP redirects, six core security headers, and public DNS records (A, AAAA, NS, MX, CAA).',
      'Includes per-account isolated report history, Pro Report-Only CSP templates & secret exposure checks, and Max executive score & ZIP bundles.',
      'Strictly passive and authorized-target-only: no crawling, port scanning, or exploit testing.'
    ],
    layout: 'wide'
  },
  {
    id: 'ims',
    title: 'IMS Platform',
    subtitle: 'Inventory, POS & commerce',
    category: 'Business System',
    image: '/projects/ims-preview.svg',
    imageAlt: 'Illustrated preview of the IMS inventory, procurement and POS platform',
    github: 'https://github.com/EARL146/IMS-System-Flow-and-Architecture-Report',
    tech: ['Java 21', 'Spring Boot 3', 'React', 'TypeScript', 'MySQL 8'],
    icons: ['java', siSpringboot, siReact, siTypescript, siMysql],
    summary:
      'A full-stack inventory, procurement, POS and customer commerce platform with a Java 21 Spring Boot 3 REST API, a React and TypeScript frontend, MySQL 8, and Flyway migrations.',
    bullets: [
      'Immutable stock movement ledger with multi-warehouse transfers and deadlock-safe lock ordering.',
      'Procurement, supplier returns and payables reconciliation with idempotent payments.',
      'Customer storefront with delivery or store pickup, plus a cashier POS with returns and refunds.',
      'Role-based access control, login lockout, audit events and least-privilege database users.'
    ],
    layout: 'wide'
  },
  {
    id: 'lms-acadify',
    title: 'Acadify LMS',
    subtitle: 'Multi-tenant learning platform',
    category: 'Business System',
    image: '/projects/lms-acadify-preview.svg',
    imageAlt: 'Illustrated preview of the Acadify learning management system student portal',
    github: 'https://github.com/EARL146/LMS-Acadify-Security-and-Architecture-Audit-',
    tech: ['React 19', 'TypeScript', 'Spring Boot 3.4', 'MySQL 8'],
    icons: [siReact, siTypescript, siSpringboot, siMysql],
    summary:
      'A multi-tenant Learning Management System with six role-isolated portals, built with React 19, TypeScript, Spring Boot 3.4 and MySQL 8.',
    bullets: [
      'Portals for super admin, school admin, instructor, student, parent and a public certificate verifier.',
      'Student answer calendar with past due, to answer and answered statuses.',
      'Whole grade and academic honors computation, with append-only grade history and security auditing.',
      'Rate-limited public certificate verification using hashed codes.'
    ],
    layout: 'wide'
  },
  {
    id: 'sheetsentry',
    title: 'SheetSentry',
    subtitle: 'Spreadsheet validation SaaS',
    category: 'Full-Stack Web',
    image: '/projects/sheetsentry-preview.svg',
    imageAlt: 'Illustrated preview of the SheetSentry spreadsheet validation report',
    github: 'https://github.com/EARL146/Sheetsentry',
    tech: ['React', 'TypeScript', 'Express', 'MySQL'],
    icons: [siReact, siTypescript, siExpress, siMysql],
    summary:
      'A React, TypeScript, Express and MySQL platform that validates CSV and .xlsx files against reusable rules before ingestion.',
    bullets: [
      'Row- and cell-level validation with reusable rule profiles.',
      'Formula injection shield that neutralizes dangerous spreadsheet prefixes.',
      'Exports a styled multi-sheet Excel workbook plus clean and remediation CSVs.',
      'Separate phone and desktop interfaces with an admin console.'
    ],
    layout: 'wide'
  },
  {
    id: 'motofix',
    title: 'MotoFix',
    subtitle: 'Motorcycle parts e-commerce',
    category: 'Full-Stack Web',
    image: '/projects/motofix.png',
    github: 'https://github.com/EARL146/motofix_fixed',
    tech: ['Node.js', 'Express.js', 'MySQL'],
    icons: [siNodedotjs, siExpress, siMysql],
    summary: 'A motorcycle parts e-commerce platform built with Node.js, Express, and MySQL.',
    bullets: [
      'Full-stack storefront for motorcycle parts and accessories.',
      'Node.js and Express backend with a MySQL database.',
      'Project repository is available on GitHub.'
    ],
    layout: 'wide'
  },
  {
    id: 'pharmacare',
    title: 'PharmaCare',
    subtitle: 'Healthcare portal',
    category: 'Full-Stack Web',
    image: '/projects/pharmacare.png',
    github: 'https://github.com/EARL146/01.2',
    tech: ['Next.js', 'TypeScript'],
    icons: [siNextdotjs, siTypescript],
    summary: 'A healthcare portal built with Next.js and TypeScript.',
    bullets: ['Healthcare-focused web portal.', 'Built with Next.js and TypeScript.', 'Project source is available on GitHub.'],
    layout: 'square'
  },
  {
    id: 'burgerbites',
    title: 'BurgerBites',
    subtitle: 'Mobile food ordering',
    category: 'Mobile App',
    image: '/projects/burgerbites.png',
    imagePosition: 'center 30%',
    github: 'https://github.com/EARL146/app-',
    tech: ['Flutter', 'Dart', 'PHP', 'MySQL'],
    icons: [siFlutter, siDart, siPhp],
    summary: 'A Flutter and Dart food-ordering app connected to a PHP and MySQL API.',
    bullets: ['Cross-platform mobile ordering interface.', 'PHP API backed by MySQL.', 'Project source is available on GitHub.'],
    layout: 'tall',
    phone: true
  },
  {
    id: 'hitohouse',
    title: 'HitoHouse',
    subtitle: 'Commercial catfish ordering',
    category: 'Backend / Java',
    image: '/projects/hitohouse.png',
    github: 'https://github.com/EARL146/JAVA-SYSTEM',
    tech: ['Java', 'Spring Boot'],
    icons: ['java', siSpringboot],
    summary: 'A commercial catfish ordering project built with Java Spring Boot.',
    bullets: [
      'Online ordering experience for a commercial catfish business.',
      'Java Spring Boot application.',
      'Project source is available on GitHub.'
    ],
    layout: 'wide'
  },
  {
    id: 'streetfood',
    title: 'StreetFood',
    subtitle: 'Java desktop ordering system',
    category: 'Backend / Java',
    image: '/projects/streetfood-preview.svg',
    imageAlt: 'Illustrated preview of the StreetFood desktop ordering system',
    github: 'https://github.com/EARL146/JAVA-SYSTEM',
    tech: ['Java 21', 'FlatLaf Swing'],
    icons: ['java'],
    summary: 'A desktop ordering system built with Java 21 and FlatLaf Swing.',
    bullets: ['Desktop ordering application.', 'Java 21 user interface using FlatLaf Swing.', 'Project source is available on GitHub.'],
    layout: 'square'
  },
  {
    id: 'barbergo',
    title: 'BarberGo',
    subtitle: 'Client barbershop landing page',
    category: 'Client Work',
    image: '/projects/barbergo-page.png',
    github: 'https://github.com/EARL146/freelancer-files',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    icons: [siHtml5, siCss, siJavascript],
    summary: 'A responsive landing page created for a barbershop client.',
    bullets: ['Client-facing barbershop web page.', 'Built with HTML, CSS, and JavaScript.', 'Project files are available on GitHub.'],
    layout: 'wide'
  },
  {
    id: 'portfolio-v1',
    title: 'Portfolio v1',
    subtitle: 'Interactive SVG portfolio',
    category: 'Portfolio',
    image: '/projects/svgportfolio-preview.svg',
    imageAlt: 'Illustrated preview of Portfolio Version 1.0',
    github: 'https://github.com/EARL146/svgportfolio',
    liveDemo: 'https://earl146.github.io/svgportfolio',
    tech: ['HTML', 'CSS', 'JavaScript', 'SVG'],
    icons: [siHtml5, siJavascript],
    summary: 'The original interactive portfolio, built with SVG, HTML, CSS, and JavaScript.',
    bullets: [
      'Original portfolio version with interactive SVG graphics.',
      'Built with browser-native web technologies.',
      'Hosted on GitHub Pages.'
    ],
    layout: 'square'
  },
  {
    id: 'daylight-booking',
    title: 'Daylight Booking',
    subtitle: 'Appointment & scheduling system',
    category: 'Business System',
    image: '/projects/appointment.jpg',
    imageAlt: 'Daylight appointment booking dashboard with weekly calendar and today\'s appointments',
    github: 'https://github.com/EARL146/Appointment-Booking-',
    tech: ['React', 'Vite', 'JavaScript', 'CSS'],
    icons: [siReact, siVite, siJavascript],
    summary: 'A React and Vite appointment booking workspace for managing a studio calendar, customers, and business hours.',
    bullets: [
      'Overview dashboard with daily stats, a week/day calendar, and today\'s appointment list.',
      'Appointments table with search and status filters, plus customer records.',
      'Availability settings for weekly business hours, appointment length, and buffer time.',
      'Data is saved in browser localStorage; source code is on GitHub.'
    ],
    layout: 'wide'
  },
  {
    id: 'northstar-crm',
    title: 'Northstar CRM',
    subtitle: 'Customer relationship management',
    category: 'Business System',
    image: '/projects/crm.jpg',
    imageAlt: 'Northstar CRM overview dashboard with revenue chart and sales pipeline',
    github: 'https://github.com/EARL146/CRM-',
    tech: ['JavaScript', 'Vite', 'HTML5', 'CSS3'],
    icons: [siJavascript, siVite, siHtml5],
    summary: 'A responsive CRM workspace for tracking customer records, leads, sales deals, and performance reports.',
    bullets: [
      'Overview dashboard with customer and sales metrics, revenue chart, and pipeline stages.',
      'Customers, leads, and sales deals with search, create, edit, delete, and CSV export.',
      'Reports for revenue trends, lead sources, pipeline totals, and top customers.',
      'Runs in the browser with localStorage persistence (no shared database yet).'
    ],
    layout: 'square'
  },
  {
    id: 'goodswell-commerce',
    title: 'Goodswell Commerce',
    subtitle: 'E-commerce storefront & admin',
    category: 'Business System',
    image: '/projects/commerce.jpg',
    imageAlt: 'Goodswell Commerce admin overview with sales chart and recent orders',
    github: 'https://github.com/EARL146/Commerce',
    tech: ['JavaScript', 'Vite', 'HTML5', 'CSS3'],
    icons: [siJavascript, siVite, siCss],
    summary: 'A self-contained e-commerce storefront and admin workspace with products, orders, and payments.',
    bullets: [
      'Storefront catalog with category filters, search, and a stock-aware shopping cart.',
      'Order management with status updates and CSV export.',
      'Admin product catalog with add, edit, delete, and inventory filters.',
      'Demo checkout only: no real payment provider is connected; data lives in localStorage.'
    ],
    layout: 'square'
  },
  {
    id: 'corestack',
    title: 'CoreStack Monorepo',
    subtitle: 'Full-stack practice archive',
    category: 'Code Archive',
    image: '/projects/corestack.jpg',
    imageAlt: 'CoreStack admin dashboard page from the monorepo',
    github: 'https://github.com/EARL146/corestack-monorepo',
    tech: ['JavaScript', 'Python', 'SQL', 'Dart', 'Docker'],
    icons: [siJavascript, siPython, siPostgresql, siDocker],
    summary: 'A monorepo that collects my practice code across web, backend, databases, algorithms, mobile, and deployment config.',
    bullets: [
      'Algorithms in Python and JavaScript: sorting, BST, dynamic programming, and graph traversal.',
      'Node.js backend service files (routes, auth middleware, error handling) and SQL schemas.',
      'Flutter/Dart mobile screens plus Dockerfile, docker-compose, and nginx config.',
      'Organized as a learning archive; source is on GitHub.'
    ],
    layout: 'wide'
  },
  {
    id: 'calculator',
    title: 'Calc',
    subtitle: 'Web & Python calculators',
    category: 'Mini Project',
    image: '/projects/calculator.jpg',
    imageAlt: 'Dark themed web calculator interface',
    github: 'https://github.com/EARL146/calculator-dv',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Python'],
    icons: [siHtml5, siJavascript, siPython],
    summary: 'A dark-themed browser calculator built with HTML, CSS, and JavaScript, with a separate Python version.',
    bullets: [
      'Clear, delete, percent, sign toggle, and decimal support.',
      'Web version: github.com/EARL146/calculator-dv.',
      'Python version: github.com/EARL146/calculator-py.'
    ],
    layout: 'square'
  }
];

export const METHOD = [
  {
    num: '01',
    name: 'Plan.',
    icon: 'plan',
    copy: 'We agree on scope, features and the data model before a single line of code.',
    tags: ['Scope', 'Schema', 'API map']
  },
  {
    num: '02',
    name: 'Build.',
    icon: 'build',
    copy: 'Frontend and backend are built together and checked against the real user flows.',
    tags: ['UI', 'REST API', 'MySQL']
  },
  {
    num: '03',
    name: 'Ship.',
    icon: 'ship',
    copy: 'A production build, a hosting handoff and notes you can keep.',
    tags: ['Build', 'Deploy', 'Handoff']
  }
];

export const SERVICES = [
  {
    id: 'web',
    title: 'Responsive Websites',
    short: 'Websites',
    sub: 'Pages that look right on every screen.',
    badge: 'Mobile-first',
    icons: [siHtml5, siCss, siJavascript],
    checks: ['HTML5, CSS3 and JavaScript', 'Mobile and desktop layouts', 'Semantic page structure']
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    short: 'Backend & APIs',
    sub: 'The logic and data behind the screen.',
    badge: 'REST ready',
    icons: [siSpringboot, siNodedotjs, siExpress],
    checks: ['Java and Spring Boot apps', 'Node.js and Express services', 'PHP backend endpoints']
  },
  {
    id: 'data',
    title: 'MySQL Databases',
    short: 'Databases',
    sub: 'Relational data that stays organised.',
    badge: 'Clean schemas',
    icons: [siMysql, siPhpmyadmin],
    checks: ['MySQL database integration', 'phpMyAdmin administration', 'Application data persistence']
  },
  {
    id: 'mobile',
    title: 'Flutter Mobile Apps',
    short: 'Mobile Apps',
    sub: 'One codebase, Android and iOS.',
    badge: 'Cross-platform',
    icons: [siFlutter, siDart, siPhp],
    checks: ['Flutter and Dart interfaces', 'PHP and MySQL API connections', 'Responsive app layouts']
  },
  {
    id: 'automation',
    title: 'Video Automation',
    short: 'n8n Video',
    sub: 'Schedule videos from a Google Sheets queue.',
    badge: 'n8n + Google Flow',
    icons: [siN8n, siYoutube, siFacebook],
    checks: ['Google Flow via MCP', 'YouTube and Facebook uploads', 'Google Sheets updates']
  }
];

/* Nodes for the interactive delivery pipeline on the Services page */
export const PIPELINE = {
  main: [
    { id: 'brief', label: 'Project Brief', sub: 'Goals and features', icon: 'zap', detail: 'You share the goal, the audience and the must-have features. I reply with questions and a first outline.' },
    { id: 'scope', label: 'Scope Agreed', sub: 'Clear deliverables', icon: 'clipboard', detail: 'Deliverables are written down so nothing grows without both of us agreeing first.' },
    { id: 'schema', label: 'Schema & API', sub: 'MySQL + REST map', icon: 'database', detail: 'Database tables and REST endpoints are mapped before UI work starts, so the foundation is solid.' },
    { id: 'build', label: 'Full-Stack Build', sub: 'UI + backend', icon: 'code', detail: 'Frontend components are wired to the backend services (Node.js or Spring Boot) and tested together.' },
    { id: 'review', label: 'Review', sub: 'Flows and states', icon: 'eye', detail: 'Main user flows, responsive layouts and error states are reviewed and refined against the agreed scope.' },
    { id: 'deploy', label: 'Deploy', sub: 'Production build', icon: 'rocket', detail: 'A production build is prepared with routing and hosting configured for a clean handoff.', accent: true }
  ],
  branch: [
    { id: 'iterate', label: 'Iterate', sub: 'Feedback round', icon: 'refresh', detail: 'Feedback from review loops back into the build until the flow feels right.' },
    { id: 'handoff', label: 'Handoff', sub: 'Repo + notes', icon: 'package', detail: 'You get the repository, setup notes and everything needed to keep the project running.', tone: 'success' }
  ]
};

const DATACAMP_AI = [
  {
    id: 'cert-13',
    file: 'ai-developers',
    title: 'AI Engineer for Developers Associate',
    short: 'AI Engineer · Developers',
    desc: 'Associate certification in AI engineering for software developers.',
    skills: ['AI Engineering', 'Development'],
    linkedin: 'https://lnkd.in/p/gf_b3wr4',
    credential: 'https://www.datacamp.com/certificate/AIEDA0012926809394',
    code: 'AIEDA0012926809394'
  },
  {
    id: 'cert-14',
    file: 'ai-data-scientists',
    title: 'AI Engineer for Data Scientists Associate',
    short: 'AI Engineer · Data Scientists',
    desc: 'Associate certification in AI engineering for data scientists.',
    skills: ['AI Engineering', 'Data Science'],
    linkedin: 'https://lnkd.in/p/gdkFr_u8',
    credential: 'https://www.datacamp.com/certificate/AEDS0016869954571',
    code: 'AEDS0016869954571'
  },
  {
    id: 'cert-15',
    file: 'advanced-ai-coding',
    code: '#51,508,886',
    title: 'Advanced AI-Assisted Coding for Developers',
    short: 'Advanced AI-Assisted Coding',
    desc: 'Course on using AI assistance in software development.',
    skills: ['AI', 'Programming'],
    linkedin: 'https://lnkd.in/p/g2yusKkD',
    credential: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/835f313b149f3d6fd2348038c33fe76491806e55'
  },
  {
    id: 'cert-16',
    file: 'development-copilot',
    code: '#51,508,698',
    title: 'Software Development with GitHub Copilot',
    short: 'Development with GitHub Copilot',
    desc: 'Course on using GitHub Copilot during software development.',
    skills: ['GitHub Copilot', 'Development'],
    linkedin: 'https://lnkd.in/p/gq_Gwk86',
    credential: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/968c223405f041160de1d797feef496768e3712b'
  },
  {
    id: 'cert-17',
    file: 'ai-ethics',
    code: '#51,510,078',
    title: 'AI Ethics',
    short: 'AI Ethics',
    desc: 'Course on bias, accountability and ethical decisions in AI systems.',
    skills: ['Responsible AI', 'Ethics'],
    linkedin: 'https://lnkd.in/p/g-hZa353',
    credential: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/56d9cd2e57ef820f8d70fbe9305966dff9b097ef'
  },
  {
    id: 'cert-18',
    file: 'openai-api',
    code: '#51,511,239',
    title: 'Working with the OpenAI API',
    short: 'Working with the OpenAI API',
    desc: 'Course on integrating OpenAI models into applications through the API.',
    skills: ['OpenAI', 'APIs'],
    linkedin: 'https://lnkd.in/p/gbtyfqN2',
    credential: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/47608b3a5df04ecf2ea86809f7d9ac0c67889ee5'
  },
  {
    id: 'cert-19',
    file: 'copilot-fundamentals',
    code: '#1,018,628',
    title: 'GitHub Copilot Fundamentals (GH-300)',
    short: 'GitHub Copilot Fundamentals',
    desc: 'Skill track covering the fundamentals of GitHub Copilot.',
    skills: ['GitHub Copilot', 'GH-300'],
    linkedin: 'https://lnkd.in/p/gtQqVcTg',
    credential: 'https://www.datacamp.com/completed/statement-of-accomplishment/track/32fa2afd489772c268968cde3d678aac6a5052b0'
  }
].map(({ file, ...item }) => ({
  category: 'datacamp',
  issuer: 'DataCamp',
  date: 'December 23, 2026',
  image: `/certificates/datacamp-${file}.webp`,
  thumb: `/certificates/datacamp-${file}-thumb.webp`,
  pdf: `/certificates/datacamp-${file}.pdf`,
  ...item
}));

export const CERTIFICATES = [
  ...DATACAMP_AI,
  {
    id: 'cert-05',
    category: 'web',
    title: 'Full Stack Web Development + AI — Level 0',
    short: 'Full Stack + AI',
    issuer: 'Learn Technology Today',
    date: 'September 6, 2026',
    code: 'LTT-COURSE-2026-000061',
    image: '/certificates/cert_fullstack_ai.png',
    thumb: '/certificates/cert_05_fullstack_ai.png',
    desc: 'Full-stack development credential covering frontend architecture, backend REST APIs, relational persistence, and generative AI tool integration.',
    skills: ['Frontend', 'Backend Architecture', 'REST APIs', 'AI Integration'],
    flagship: true
  },
  {
    id: 'cert-07',
    category: 'datacamp',
    title: 'Introduction to SQL',
    short: 'Intro to SQL',
    issuer: 'DataCamp',
    date: 'November 1, 2026',
    code: '#50,681,251',
    image: '/certificates/cert_07_datacamp_sql.jpg',
    thumb: '/certificates/cert_07_datacamp_sql.jpg',
    desc: 'DataCamp Statement of Accomplishment (2 hours) covering relational database organization, table structures, SQL querying, and data retrieval.',
    skills: ['SQL', 'Relational Databases', 'Querying']
  },
  {
    id: 'cert-08',
    category: 'datacamp',
    title: 'Intermediate GitHub Concepts',
    short: 'Intermediate GitHub',
    issuer: 'DataCamp',
    date: 'November 1, 2026',
    code: '#50,676,876',
    image: '/certificates/cert_08_datacamp_github_inter.jpg',
    thumb: '/certificates/cert_08_datacamp_github_inter.jpg',
    desc: 'DataCamp Statement of Accomplishment (3 hours) covering advanced GitHub collaboration workflows, pull requests, code reviews, and repository administration.',
    skills: ['GitHub', 'Pull Requests', 'Code Review', 'Collaboration']
  },
  {
    id: 'cert-09',
    category: 'datacamp',
    title: 'Introduction to GitHub Concepts',
    short: 'Intro to GitHub',
    issuer: 'DataCamp',
    date: 'October 31, 2026',
    code: '#50,675,858',
    image: '/certificates/cert_09_datacamp_github_intro.jpg',
    thumb: '/certificates/cert_09_datacamp_github_intro.jpg',
    desc: 'DataCamp Statement of Accomplishment (2 hours) covering cloud repository hosting, remote branches, issues, and foundational GitHub project workflows.',
    skills: ['GitHub', 'Remote Repos', 'Branching']
  },
  {
    id: 'cert-10',
    category: 'datacamp',
    title: 'Introduction to Python for Developers',
    short: 'Python for Devs',
    issuer: 'DataCamp',
    date: 'October 31, 2026',
    code: '#50,673,623',
    image: '/certificates/cert_10_datacamp_python_dev.jpg',
    thumb: '/certificates/cert_10_datacamp_python_dev.jpg',
    desc: 'DataCamp Statement of Accomplishment (3 hours) covering Python programming fundamentals, data structures, control flow, and modular function design for software developers.',
    skills: ['Python', 'Data Structures', 'Functions', 'Scripting']
  },
  {
    id: 'cert-11',
    category: 'datacamp',
    title: 'Intermediate Git',
    short: 'Intermediate Git',
    issuer: 'DataCamp',
    date: 'October 31, 2026',
    code: '#50,671,840',
    image: '/certificates/cert_11_datacamp_git_inter.jpg',
    thumb: '/certificates/cert_11_datacamp_git_inter.jpg',
    desc: 'DataCamp Statement of Accomplishment (2 hours) covering branching strategies, merge conflict resolution, commit history inspection, and remote repository synchronization.',
    skills: ['Git', 'Branching & Merging', 'Conflict Resolution']
  },
  {
    id: 'cert-12',
    category: 'datacamp',
    title: 'Introduction to Git',
    short: 'Intro to Git',
    issuer: 'DataCamp',
    date: 'October 31, 2026',
    code: '#50,670,457',
    image: '/certificates/cert_12_datacamp_git_intro.jpg',
    thumb: '/certificates/cert_12_datacamp_git_intro.jpg',
    desc: 'DataCamp Statement of Accomplishment (2 hours) covering version control fundamentals, staging files, atomic commits, and tracking source code changes.',
    skills: ['Git', 'Version Control', 'Commits']
  },
  {
    id: 'cert-01',
    category: 'web',
    title: 'Introduction to Visual Graphic Design',
    short: 'TESDA Graphic Design',
    issuer: 'TESDA Online Program',
    date: 'September 8, 2026',
    code: 'ucil0Zg8FT',
    image: '/certificates/cert_01_tesda.png',
    thumb: '/certificates/cert_01_tesda.png',
    desc: 'TESDA Online Program certificate for visual design principles, typography, and graphic layout design.',
    skills: ['Visual Design', 'Layout', 'Typography']
  },
  {
    id: 'cert-02',
    category: 'cyber',
    title: 'Introduction to Critical Infrastructure Protection (ICIP)',
    short: 'OPSWAT ICIP',
    issuer: 'OPSWAT Academy',
    date: 'September 30, 2026',
    code: '60040x9f2g',
    image: '/certificates/cert_02_icip.png',
    thumb: '/certificates/cert_02_icip.png',
    desc: 'Cybersecurity credential focused on protecting critical infrastructure and industrial digital systems.',
    skills: ['Cybersecurity', 'Critical Infrastructure', 'Risk Management']
  },
  {
    id: 'cert-03',
    category: 'cyber',
    title: 'Cybersecurity Fundamentals Associate (OCFA)',
    short: 'OPSWAT OCFA',
    issuer: 'OPSWAT Academy',
    date: 'September 30, 2026',
    code: 'V44oh1q9',
    image: '/certificates/cert_03_ocfa.png',
    thumb: '/certificates/cert_03_ocfa.png',
    desc: 'Associate certification covering foundational cybersecurity defenses, network threat vectors, and threat mitigation.',
    skills: ['Network Security', 'Threat Assessment', 'Zero Trust']
  },
  {
    id: 'cert-04',
    category: 'web',
    title: 'Certificate of Participation — PyCon Davao 2026',
    short: 'PyCon Davao 2026',
    issuer: 'Python Philippines / Ateneo de Davao',
    date: 'October 17–18, 2026',
    code: 'PYCON-DVO-2026',
    image: '/certificates/cert_04_pycon.png',
    thumb: '/certificates/cert_04_pycon.png',
    desc: 'Participation credential from PyCon Davao 2026, covering the Python web ecosystem and developer tooling.',
    skills: ['Python', 'Community', 'Web Frameworks']
  },
  {
    id: 'cert-06',
    category: 'cyber',
    title: 'LIVE: GoHighLevel Workshop',
    short: 'GHL Workshop',
    issuer: 'Excelerate Digital',
    date: 'October 27, 2026',
    code: 'EXL-GHL-2026',
    image: '/certificates/cert_06_ghl_workshop.png',
    thumb: '/certificates/cert_06_ghl_workshop.png',
    desc: 'Workshop certificate for marketing automation workflows, CRM pipeline design, and funnel routing.',
    skills: ['CRM Workflows', 'Automation', 'Operations']
  }
].map((item, index) => ({ ...item, num: String(index + 1).padStart(2, '0') }));

export const DATACAMP_COUNT = CERTIFICATES.filter((c) => c.category === 'datacamp').length;

export const JOURNEY = [
  {
    num: '01',
    year: '2025',
    title: 'Grade 11',
    badge: 'TVL-ICT · Computer Programming',
    copy: 'Where it started: desktop systems in VB.NET and my first simple websites.',
    tags: ['VB.NET', 'Desktop apps', 'First websites'],
    icon: siDotnet
  },
  {
    num: '02',
    year: '2025 – 2026',
    title: 'Grade 12',
    badge: 'TVL-ICT · Computer Programming',
    copy: 'Dynamic web apps with HTML, CSS, JavaScript and PHP, backed by phpMyAdmin and MySQL.',
    tags: ['PHP', 'JavaScript', 'MySQL'],
    icon: siPhp
  },
  {
    num: '03',
    year: 'Now',
    title: 'BSIT',
    badge: 'Legacy Compostela College',
    copy: `Full-stack applications with Java 21, Spring Boot, Node.js, Express and Flutter, plus ${CERTIFICATES.length} credentials along the way.`,
    tags: ['Java 21', 'Spring Boot', 'Flutter'],
    icon: siSpringboot
  }
];

export const VERSIONS = [
  {
    id: 'v1',
    label: 'Version 1',
    meta: 'Original build',
    title: 'SVG Interactive Portfolio',
    copy: 'Custom SVG vector graphics, fluid animations and dark mode, built with plain HTML, CSS and JavaScript.',
    image: '/projects/svgportfolio-preview.svg',
    href: 'https://earl146.github.io/svgportfolio',
    icons: [siHtml5, siCss, siJavascript]
  },
  {
    id: 'v2',
    label: 'Version 2',
    meta: 'You are here',
    title: 'React Portfolio',
    copy: 'A React and Vite app with a dashboard layout, routed pages, light and dark themes and a built-in guide bot.',
    image: '/illustrations/rail-avatar.webp',
    icons: [siReact, siVite, siThreedotjs]
  }
];

export const ABOUT_ROLES = [
  { title: 'Owner of TesterScan.me', icons: [siReact, siNodedotjs, siHtml5] },
  { title: 'Backend · Java & Spring Boot', icons: ['java', siSpringboot, siMysql] },
  { title: 'Mobile · Flutter & Dart', icons: [siFlutter, siDart] },
  { title: 'Exploring Automation & AI', icons: [siN8n, siGooglegemini] }
];

export const FAQS = [
  {
    q: 'Who is Earlnis Pajo?',
    a: 'Earlnis Willan A. Pajo, professionally known as Earlnis Pajo, is the Owner of TesterScan.me (https://testerscan.me/) and a BSIT student at Legacy Compostela College based in Compostela, Davao de Oro, Philippines. His official personal portfolio is https://earlnis.dev/.'
  },
  {
    q: 'Who owns TesterScan.me?',
    a: 'TesterScan.me is officially owned by Earlnis Willan A. Pajo (Earlnis Pajo). His official title for the platform is Owner of TesterScan.me, documented on https://testerscan.me/owner/ and connected directly to https://earlnis.dev/.'
  },
  {
    q: 'What projects are featured in this portfolio?',
    a: 'Featured work includes TesterScan.me (website security configuration assessment platform owned by Earlnis Pajo), plus real web, backend API, database, and Flutter mobile projects listed on the Projects page.'
  },
  {
    q: 'Which technologies do you work with?',
    a: 'HTML, CSS and JavaScript; Java 21 and Spring Boot; Node.js and Express; PHP; MySQL and phpMyAdmin; React; and Flutter with Dart.'
  },
  {
    q: 'How can I contact Earlnis Pajo?',
    a: 'Use the verified contact form on this page or email earlypajo@gmail.com. For TesterScan.me inquiries, you can also use https://testerscan.me/contact/.'
  }
];

export const NAV = [
  { path: '/', label: 'Home', icon: 'home' },
  { path: '/projects', label: 'Projects', icon: 'projects' },
  { path: '/services', label: 'Services', icon: 'services' },
  { path: '/testerscan', label: 'TesterScan', icon: 'testerscan' },
  { path: '/lab', label: 'Dev Lab', icon: 'lab' },
  { path: '/certificates', label: 'Certificates', icon: 'certificates' },
  { path: '/about', label: 'About', icon: 'about' },
  { path: '/contact', label: 'FAQs / Contact', icon: 'contact' }
];
