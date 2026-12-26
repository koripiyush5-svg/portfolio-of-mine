export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export interface TimelineChapter {
  id: string;
  phase: string;
  title: string;
  label: string;
  body: string;
  accent: 'orange' | 'yellow' | 'lime' | 'ink';
}

export interface SkillItem {
  name: string;
  category: SkillCategoryKey;
  code: string;
  note: string;
  geometry: 'rings' | 'grid' | 'terminal' | 'radar';
}

export type SkillCategoryKey =
  | 'programming'
  | 'development'
  | 'tools'
  | 'cloud-ai';

export interface SkillCategory {
  key: SkillCategoryKey;
  index: string;
  title: string;
  accent: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tag: string;
  accent: string;
  kind: 'surveillance' | 'aws-wedding' | 'hacktoberfest' | 'groq' | 'tokenizer';
  description: string;
  extendedDescription: string;
  features: string[];
  technologies: string[];
  statusNote: string;
  githubUrl?: string;
  liveUrl?: string;
  liveDemoNote?: string;
  repoSlug?: string;
}

export interface AchievementItem {
  index: string;
  category: string;
  title: string;
  highlight?: string;
  summary: string;
  detail: string;
  accent: string;
  linkUrl?: string;
  linkLabel?: string;
}

export interface BeyondCodeItem {
  index: string;
  title: string;
  tagline: string;
  story: string;
  accent: string;
  motif: 'controller' | 'spark' | 'wrench' | 'prism' | 'nodes' | 'compass';
}

export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  html_url: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
}

export const IDENTITY = {
  name: 'Piyush Kori',
  firstName: 'PIYUSH',
  lastName: 'KORI',
  role: 'Computer Science Student | Aspiring Web Developer',
  college: 'Newton School of Technology',
  stage: 'First Year, Semester 1',
  location: 'India',
  email: 'koripiyush5@gmail.com',
  githubUsername: 'koripiyush5-svg',
  githubUrl: 'https://github.com/koripiyush5-svg',
  linkedinUrl: 'https://www.linkedin.com/in/piyush-kori-84282b420/',
  heroSubtitle: 'BUILDING THINGS. BREAKING LIMITS. LEARNING CONSTANTLY.',
  heroIntro:
    "I'm a computer science student passionate about software development, technology and solving real-world problems through code.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', index: '01' },
  { id: 'about', label: 'ABOUT', index: '02' },
  { id: 'skills', label: 'SKILLS', index: '03' },
  { id: 'projects', label: 'PROJECTS', index: '04' },
  { id: 'achievements', label: 'ACHIEVEMENTS', index: '05' },
  { id: 'contact', label: 'CONTACT', index: '06' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm a first-year computer science student exploring the world of software development, open source and emerging technologies.",
  "My journey started with curiosity about how technology works. Today, I'm learning to turn ideas into actual products.",
  'I enjoy experimenting, participating in hackathons, collaborating with people and building projects that solve meaningful problems.',
  "I'm still at the beginning of my journey, but I'm serious about improving every day.",
];

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: 'curiosity',
    phase: 'CHAPTER 01',
    title: 'Curiosity',
    label: 'WHERE IT STARTED',
    body: 'Wondering how screens, games, and software behave under the hood turned passive curiosity into an urge to build and break things myself.',
    accent: 'orange',
  },
  {
    id: 'fundamentals',
    phase: 'CHAPTER 02',
    title: 'Foundations',
    label: 'FIRST PRINCIPLES',
    body: 'Core programming fundamentals in Python and Go lang, sharpened alongside web basics and comfortable navigation inside the Linux terminal.',
    accent: 'yellow',
  },
  {
    id: 'hackathons',
    phase: 'CHAPTER 03',
    title: 'Hackathons & Open Source',
    label: 'LEARNING IN PUBLIC',
    body: 'Winning an orientation-week Buildathon, exploring Hacktoberfest and open source, pitching an AI surveillance concept for Smart India Hackathon, and shipping a 3D wedding seating planner for AWS Winter Hacks.',
    accent: 'lime',
  },
  {
    id: 'today',
    phase: 'CHAPTER 04',
    title: 'Semester 01 & Ahead',
    label: 'NEWTON SCHOOL OF TECHNOLOGY',
    body: 'First year, Semester 1 — staying grounded, pushing craft daily, and turning ambitious experiments into real software.',
    accent: 'ink',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    key: 'programming',
    index: '01',
    title: 'PROGRAMMING',
    accent: '#F04400',
    summary: 'Core logic, problem solving, and foundational software languages.',
  },
  {
    key: 'development',
    index: '02',
    title: 'DEVELOPMENT',
    accent: '#FFD91A',
    summary: 'Interactive, expressive, and responsive engineering on the web.',
  },
  {
    key: 'tools',
    index: '03',
    title: 'DEVELOPER TOOLS',
    accent: '#F2EFE9',
    summary: 'Unix-first command-line fluency and collaborative Git workflows.',
  },
  {
    key: 'cloud-ai',
    index: '04',
    title: 'CLOUD AND AI',
    accent: '#D0F030',
    summary: 'Cloud fundamentals alongside computer vision exploration.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'programming',
    code: 'PRG-01',
    note: 'Primary language for problem solving, scripting, algorithms practice, and computer vision exploration.',
    geometry: 'rings',
  },
  {
    name: 'Programming Fundamentals',
    category: 'programming',
    code: 'PRG-02',
    note: 'Decomposition, control flow, state logic, and reasoning cleanly from first principles.',
    geometry: 'grid',
  },
  {
    name: 'Go lang',
    category: 'programming',
    code: 'PRG-03',
    note: 'Exploring clean typed systems programming, simplicity, and fast compiled tooling.',
    geometry: 'radar',
  },
  {
    name: 'HTML',
    category: 'development',
    code: 'DEV-01',
    note: 'Semantic document architecture structured for clarity, accessibility, and SEO.',
    geometry: 'grid',
  },
  {
    name: 'CSS',
    category: 'development',
    code: 'DEV-02',
    note: 'Editorial typography, brutalist layouts, fluid responsiveness, and tactile micro-interactions.',
    geometry: 'rings',
  },
  {
    name: 'JavaScript',
    category: 'development',
    code: 'DEV-03',
    note: 'Interactive browser logic, animation choreography, API integration, and dynamic UIs.',
    geometry: 'radar',
  },
  {
    name: 'Frontend Development',
    category: 'development',
    code: 'DEV-04',
    note: 'Component-driven craft uniting visual storytelling with crisp performance.',
    geometry: 'grid',
  },
  {
    name: 'Linux',
    category: 'tools',
    code: 'OPS-01',
    note: 'Filesystems, processes, permissions, and reliable developer environments.',
    geometry: 'terminal',
  },
  {
    name: 'Terminal',
    category: 'tools',
    code: 'OPS-02',
    note: 'Keyboard-first builds, scripting, Git operations, and fast iteration.',
    geometry: 'terminal',
  },
  {
    name: 'Git',
    category: 'tools',
    code: 'OPS-03',
    note: 'Safe branching, clear history, and disciplined version control.',
    geometry: 'rings',
  },
  {
    name: 'GitHub',
    category: 'tools',
    code: 'OPS-04',
    note: 'Publishing projects, collaborating in open source, and tracking live deployments.',
    geometry: 'radar',
  },
  {
    name: 'AWS',
    category: 'cloud-ai',
    code: 'CLD-01',
    note: 'Cloud platform concepts explored through hands-on learning and AWS Winter Hacks.',
    geometry: 'radar',
  },
  {
    name: 'Computer Vision',
    category: 'cloud-ai',
    code: 'CV-01',
    note: 'Turning visual frames into structured spatial understanding for real-world challenges.',
    geometry: 'radar',
  },
  {
    name: 'Object Detection',
    category: 'cloud-ai',
    code: 'CV-02',
    note: 'Identifying and localizing entities within video streams as studied in the SIH concept.',
    geometry: 'grid',
  },
  {
    name: 'Object Tracking',
    category: 'cloud-ai',
    code: 'CV-03',
    note: 'Maintaining consistent subject identity and trajectories across overlapping camera zones.',
    geometry: 'rings',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-surveillance',
    index: '01',
    title: 'AI MULTI-CAMERA SURVEILLANCE',
    subtitle: 'Smart India Hackathon Problem Statement Concept',
    tag: 'SIH CONCEPT · COMPUTER VISION',
    accent: '#F04400',
    kind: 'surveillance',
    description:
      'An intelligent surveillance concept developed for a Smart India Hackathon problem statement — moving beyond passive recording toward coordinated, risk-aware awareness across multiple feeds.',
    extendedDescription:
      'Explores how overlapping camera streams can detect subjects, track movement across zones, score evolving risk dynamically, and surface timely alerts. The interactive preview simulates this conceptual multi-camera workflow and does not display real CCTV footage or claim a deployed backend.',
    features: [
      'Computer Vision',
      'Object Detection',
      'Multi-camera Tracking',
      'Movement Analysis',
      'Dynamic Risk Scoring',
      'Real-time Alerts',
    ],
    technologies: ['Python', 'Computer Vision', 'Object Detection', 'Object Tracking'],
    statusNote:
      'Hackathon problem-statement concept. No public repository or live backend URL is attached to avoid fabricating unverified links.',
  },
  {
    id: 'aws-winter-hacks',
    index: '02',
    title: 'AWS WINTER HACKS',
    subtitle: 'Comfort Boat — Cinematic 3D Wedding Seating Planner',
    tag: 'AWS WINTER HACKS · 3D WEB',
    accent: '#FFD91A',
    kind: 'aws-wedding',
    description:
      'Comfort Boat is a cinematic 3D wedding seating planner built for AWS Winter Hacks using Next.js, Three.js, React Three Fiber, and GSAP — bringing interactive spatial planning to the browser.',
    extendedDescription:
      'Combines cloud-oriented hackathon exploration during AWS Winter Hacks with an interactive 3D web application. Built with Next.js 14, React Three Fiber, Drei, Postprocessing, Three.js, TypeScript, Tailwind CSS, and GSAP for fluid camera transitions and spatial seating visualization.',
    features: [
      'Interactive 3D Wedding Seating Planner',
      'React Three Fiber & Drei Scene Graph',
      'GSAP Cinematic Camera Motion',
      'Postprocessing & Lighting Effects',
      'AWS Winter Hacks Cloud Exploration',
    ],
    technologies: ['Next.js', 'Three.js', 'React Three Fiber', 'TypeScript', 'GSAP', 'Tailwind CSS'],
    statusNote:
      'Published on GitHub at koripiyush5-svg/comfort-boat with a live Vercel deployment.',
    githubUrl: 'https://github.com/koripiyush5-svg/comfort-boat',
    liveUrl: 'https://comfort-boat.vercel.app',
    repoSlug: 'koripiyush5-svg/comfort-boat',
  },
  {
    id: 'hacktoberfest',
    index: '03',
    title: 'HACKTOBERFEST',
    subtitle: 'Team-4pi · Hostlur — AI Hostel Management Platform',
    tag: 'HACKTOBERFEST · TEAM-4PI',
    accent: '#D0F030',
    kind: 'hacktoberfest',
    description:
      'Built Hostlur with Team-4pi — an AI-assisted hostel complaint management and resident living platform that centralizes reporting, multimodal photo triage, and dual warden–student resolution verification.',
    extendedDescription:
      'Replaces scattered WhatsApp threads and paper logbooks with structured complaint tracking across Wi-Fi, water, electricity, food, cleanliness, maintenance, and safety. Features Google Gemma 4 multimodal image-and-text triage with deterministic fallback resilience, role-based Student and Warden login, a 7-day mess menu, curfew timings, and emergency contacts.',
    features: [
      'Dual Warden & Student Verification',
      'Gemma 4 Multimodal Image & Text Triage',
      'Deterministic Offline Fallback Resilience',
      'Role-Based Student & Warden Auth',
      'Mess Timings & 7-Day Rotating Menu',
      'Curfew Info & Verified Contacts',
    ],
    technologies: ['Python', 'Gemma 4 API', 'SQLite', 'REST API', 'Vercel'],
    statusNote:
      'Collaborative team repository published at dhruvkashiv/Team-4pi with a live Vercel deployment.',
    githubUrl: 'https://github.com/dhruvkashiv/Team-4pi',
    liveUrl: 'https://team-4pi.vercel.app/',
    repoSlug: 'dhruvkashiv/Team-4pi',
  },
  {
    id: 'groq-playground',
    index: '04',
    title: 'GROQ PLAYGROUND',
    subtitle: 'Zero-Shot, One-Shot & Fused-Shot LPU Classifier',
    tag: 'AI TOOLING · GROQ LPU',
    accent: '#F04400',
    kind: 'groq',
    description:
      'An interactive LLM playground powered by the Groq LPU inference engine with real-time detection, benchmarking, and classification of Zero-Shot, One-Shot, and Fused-Shot prompting paradigms.',
    extendedDescription:
      'Connects directly to Groq’s OpenAI-compatible API with a built-in Demo/Simulation mode so anyone can explore the interface without an API key. Supports fast model switching across llama-3.3-70b-versatile, llama-3.1-8b-instant, deepseek-r1-distill-llama-70b, mixtral-8x7b-32768, and gemma2-9b-it while analyzing prompt exemplars and structure.',
    features: [
      'Native Groq LPU API Integration',
      '0-Shot / 1-Shot / Fused-Shot Classifier',
      'Built-in Demo & Simulation Mode',
      'Dynamic Multi-Model Selector',
      'Confidence Verdict & Exemplar Breakdown',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Groq API', 'LLM Prompting'],
    statusNote:
      'Published on GitHub at koripiyush5-svg/groq-playground with a live Vercel deployment.',
    githubUrl: 'https://github.com/koripiyush5-svg/groq-playground',
    liveUrl: 'https://groq-playground-five.vercel.app',
    repoSlug: 'koripiyush5-svg/groq-playground',
  },
  {
    id: 'tokenizer',
    index: '05',
    title: 'TOKENIZER',
    subtitle: 'Tokyo Token Lab — Interactive BPE & Embedding Studio',
    tag: 'NLP LAB · TOKYO-TOKEN-LAB',
    accent: '#F2EFE9',
    kind: 'tokenizer',
    description:
      'Tokyo Token Lab is an interactive AI developer playground exploring how human language breaks into discrete tokens across pretrained BPE, educational BPE, word-based, and character-based tokenizers.',
    extendedDescription:
      'Designed as a hands-on educational laboratory featuring interactive token pills, a token inspector showing IDs, character lengths, and UTF-8 hex byte sequences, a searchable breakdown table, live compression statistics, and PCA-based semantic embedding exploration styled with a dark cinematic interface.',
    features: [
      '4 Tokenization Paradigms (BPE, Word, Char)',
      'Interactive Token Pills & Inspector',
      'UTF-8 Hex Byte Sequence Breakdown',
      'Live Token-to-Word Compression Stats',
      'Searchable & Sortable Token Table',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'BPE', 'Tailwind CSS', 'Plotly.js'],
    statusNote:
      'Published on GitHub at koripiyush5-svg/tokyo-token-lab with a live Vercel deployment.',
    githubUrl: 'https://github.com/koripiyush5-svg/tokyo-token-lab',
    liveUrl: 'https://tokyo-token-lab.vercel.app',
    repoSlug: 'koripiyush5-svg/tokyo-token-lab',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    category: 'COMPETITION',
    title: 'BUILDATHON WINNER',
    highlight: '30–35 TEAMS',
    summary:
      'Won during orientation week, competing against approximately 30–35 teams.',
    detail:
      'Intense orientation-week sprint challenging rapid ideation, collaboration, execution speed, and pitching a cohesive build.',
    accent: '#FFD91A',
  },
  {
    index: '02',
    category: 'HACKTOBERFEST',
    title: 'HACKTOBERFEST',
    highlight: 'MID-EVALUATION PASSED',
    summary:
      'I along with my team passed the mid-evaluation and presented our project.',
    detail:
      'Collaborated as Team-4pi on Hostlur, an AI-assisted hostel complaint management and resident living platform built with Python and Google Gemma 4 multimodal triage. I along with my team passed the mid-evaluation and presented our project.',
    accent: '#D0F030',
    linkUrl: 'https://github.com/dhruvkashiv/Team-4pi',
    linkLabel: 'VIEW TEAM-4PI REPO',
  },
  {
    index: '03',
    category: 'OPEN SOURCE',
    title: 'OPEN SOURCE',
    highlight: 'GITHUB',
    summary: 'Open source contributions and collaborative Git workflows.',
    detail:
      'Learning collaborative repository workflows with Git and GitHub, navigating real open-source projects, and engaging with community code.',
    accent: '#F2EFE9',
    linkUrl: 'https://github.com/koripiyush5-svg',
    linkLabel: 'GITHUB PROFILE',
  },
  {
    index: '04',
    category: 'HACKATHON',
    title: 'SMART INDIA HACKATHON',
    highlight: 'AI CONCEPT',
    summary: 'Worked on an AI-powered multi-camera surveillance concept.',
    detail:
      'Explored object detection, multi-camera tracking, movement analysis, dynamic risk scoring, and real-time alert architecture for a real-world problem statement.',
    accent: '#F04400',
  },
  {
    index: '05',
    category: 'CLOUD',
    title: 'AWS WINTER HACKS',
    highlight: 'COMFORT BOAT',
    summary: 'Participation and cloud technology learning — shipped a 3D wedding seating planner.',
    detail:
      'Combined cloud exploration during AWS Winter Hacks with building Comfort Boat, a cinematic 3D wedding seating planner published on GitHub.',
    accent: '#FFD91A',
    linkUrl: 'https://github.com/koripiyush5-svg/comfort-boat',
    linkLabel: 'VIEW REPO',
  },
  {
    index: '06',
    category: 'LEADERSHIP',
    title: 'LEADERSHIP',
    highlight: 'RAINBOW CONCEPT',
    summary:
      'Led the college Ganesh Chaturthi decoration team using a rainbow-themed concept.',
    detail:
      'Directed team coordination, visual planning, and execution to bring a vibrant rainbow-themed campus celebration to life.',
    accent: '#F04400',
  },
  {
    index: '07',
    category: 'ORGANIZATION',
    title: 'AIESEC',
    highlight: 'COLLABORATION',
    summary: 'Collaboration and organizational experience.',
    detail:
      'Developing teamwork, communication, and execution discipline alongside technical computer science studies.',
    accent: '#D0F030',
  },
];

export const BEYOND_CODE: BeyondCodeItem[] = [
  {
    index: '01',
    title: 'GAMING',
    tagline: 'Systems, pacing & feedback loops.',
    story:
      'Games trained my eye for timing, visual hierarchy, and how intuitive mechanics turn complexity into flow.',
    accent: '#F04400',
    motif: 'controller',
  },
  {
    index: '02',
    title: 'TECHNOLOGY EXPERIMENTATION',
    tagline: 'Test, break, understand, rebuild.',
    story:
      'Curiosity drives everything — trying unfamiliar stacks, poking inside the terminal, and turning wild concepts into prototypes.',
    accent: '#FFD91A',
    motif: 'spark',
  },
  {
    index: '03',
    title: 'LEARNING NEW TOOLS',
    tagline: 'Always sharpening the craft.',
    story:
      'From Go lang and Linux utilities to 3D web scenes and animation engines, every new tool opens a new way of thinking.',
    accent: '#D0F030',
    motif: 'wrench',
  },
  {
    index: '04',
    title: 'CREATIVE DESIGN',
    tagline: 'Contrast, tension & typography.',
    story:
      'Great software should feel unforgettable, not just compile cleanly. Layout, rhythm, and restraint matter deeply to me.',
    accent: '#F04400',
    motif: 'prism',
  },
  {
    index: '05',
    title: 'COLLABORATION',
    tagline: 'Sharpest ideas are built together.',
    story:
      'Hackathons, open source, and college teams taught me how much faster and better we grow when building with others.',
    accent: '#FFD91A',
    motif: 'nodes',
  },
  {
    index: '06',
    title: 'EXPLORING NEW IDEAS',
    tagline: 'Relentlessly curious.',
    story:
      'Computer vision, cloud architecture, interactive 3D, or experimental interfaces — if it sparks wonder, I want to explore it.',
    accent: '#D0F030',
    motif: 'compass',
  },
];

export const TICKER_PHRASES = [
  'NOT ORDINARY',
  'PIYUSH KORI',
  'NEWTON SCHOOL OF TECHNOLOGY',
  'FIRST YEAR · SEMESTER 1',
  'BUILDING THINGS',
  'BREAKING LIMITS',
  'LEARNING CONSTANTLY',
  'PYTHON · WEB · CLOUD · CV',
];

export const MARQUEE_TAGS = [
  { label: 'PYTHON', bg: '#F04400', color: '#000000' },
  { label: 'GO LANG', bg: '#FFD91A', color: '#000000' },
  { label: 'JAVASCRIPT', bg: '#F2EFE9', color: '#000000' },
  { label: 'HTML / CSS', bg: '#161616', color: '#F2EFE9' },
  { label: 'LINUX', bg: '#D0F030', color: '#000000' },
  { label: 'GIT & GITHUB', bg: '#F2EFE9', color: '#000000' },
  { label: 'AWS', bg: '#F04400', color: '#000000' },
  { label: 'COMPUTER VISION', bg: '#FFD91A', color: '#000000' },
  { label: 'THREE.JS & R3F', bg: '#161616', color: '#F2EFE9' },
  { label: 'FRONTEND CRAFT', bg: '#D0F030', color: '#000000' },
];

export const GITHUB_FALLBACK_USER: GitHubUser = {
  login: 'koripiyush5-svg',
  name: 'Piyush Kori',
  bio: 'New to Github',
  html_url: 'https://github.com/koripiyush5-svg',
  avatar_url: 'https://avatars.githubusercontent.com/u/306708776?v=4',
  public_repos: 9,
  followers: 0,
  following: 0,
  updated_at: '2026-11-27T06:46:12Z',
};

export const GITHUB_FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1503333616,
    name: 'comfort-boat',
    description:
      'Comfort Boat — Cinematic 3D Wedding Seating Planner built with Next.js, Three.js, R3F & GSAP',
    html_url: 'https://github.com/koripiyush5-svg/comfort-boat',
    homepage: 'https://comfort-boat.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2026-12-19T14:33:14Z',
  },
  {
    id: 2,
    name: 'gambit',
    description: 'Gambit: The package for computation in game theory',
    html_url: 'https://github.com/koripiyush5-svg/gambit',
    homepage: 'https://www.gambit-project.org',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: true,
    updated_at: '2026-12-01T10:06:34Z',
  },
  {
    id: 3,
    name: 'portfolio-2026',
    description: null,
    html_url: 'https://github.com/koripiyush5-svg/portfolio-2026',
    homepage: 'https://portfolio-2026-lake-theta.vercel.app',
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2026-11-29T16:39:07Z',
  },
  {
    id: 4,
    name: 'tokyo-token-lab',
    description: null,
    html_url: 'https://github.com/koripiyush5-svg/tokyo-token-lab',
    homepage: 'https://tokyo-token-lab.vercel.app',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2026-11-19T16:44:44Z',
  },
  {
    id: 5,
    name: 'groq-playground',
    description:
      'Interactive Groq LPU Playground with Zero-Shot, One-Shot, and Fused-Shot Classifier',
    html_url: 'https://github.com/koripiyush5-svg/groq-playground',
    homepage: 'https://groq-playground-five.vercel.app',
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2026-11-19T16:43:20Z',
  },
  {
    id: 6,
    name: 'algorithms',
    description: 'Minimal examples of data structures and algorithms in Python',
    html_url: 'https://github.com/koripiyush5-svg/algorithms',
    homepage: 'http://keon.kim/algorithms/',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    fork: true,
    updated_at: '2026-11-14T14:52:26Z',
  },
  {
    id: 7,
    name: 'Portfolio',
    description:
      'A digital space where code meets creativity — showcasing my projects, skills, and developer journey',
    html_url: 'https://github.com/koripiyush5-svg/Portfolio',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2026-11-09T17:21:21Z',
  },
  {
    id: 8,
    name: 'turing',
    description: null,
    html_url: 'https://github.com/koripiyush5-svg/turing',
    homepage: null,
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2026-09-24T06:44:37Z',
  },
  {
    id: 9,
    name: 'GitPractice',
    description: null,
    html_url: 'https://github.com/koripiyush5-svg/GitPractice',
    homepage: null,
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2026-09-08T18:46:21Z',
  },
];
