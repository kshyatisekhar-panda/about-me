// Single source for everything the homepage and the résumé page both show.
// Edit facts here, not in the components.

export const person = {
  name: 'Kshyatisekhar Panda',
  role: 'Software Developer',
  title: 'Senior Analyst Programmer',
  employer: 'Gateway Digital Sweden AB',
  location: 'Stockholm, Sweden',
  email: 'kshyatisekhar.dev@gmail.com',
  careerStart: 2018,
  site: 'https://kshyatisekhar-panda.vercel.app',
  summary:
    'Software developer in Stockholm with 8 years of experience building web applications in TypeScript, React and Node.js, six and a half of them on one large real time system. Since 2025 my main work is building AI agents that help write and change web applications, using Claude Code, Codex and GitHub Copilot. In my own time I build and test AI tools, from search systems to safety layers for AI requests. Worked in India and Sweden, from trainee to Senior Analyst Programmer.',
};

export const links = {
  github: 'https://github.com/kshyatisekhar-panda',
  linkedin: 'https://www.linkedin.com/in/kshyatisekhar-panda/',
  devto: 'https://dev.to/kshyatisekhar_panda_a6076',
  youtube: 'https://youtube.com/@imhumanpanda_',
  instagram: 'https://www.instagram.com/sportsandme_/',
  cricket: 'https://cricclubs.com/cricketse/viewPlayer.do?playerId=3361996&clubId=8318',
};

export interface Role {
  title: string;
  period: string;
  skills: string[];
  summary?: string;
  // What I actually built in the role, from my own CV. No client names.
  highlights?: string[];
}

export interface Employer {
  company: string;
  note?: string;
  location: string;
  period: string;
  roles: Role[];
}

export const experience: Employer[] = [
  {
    company: 'Gateway Digital Sweden AB',
    note: 'Part of Gateway Group of Companies',
    location: 'Stockholm, Sweden',
    period: '2022 to present',
    roles: [
      {
        title: 'Senior Analyst Programmer',
        period: 'Sep 2024 to present',
        summary: 'Consultant on site in Stockholm. Since 2025 I build AI agents that write and update web applications, the instructions that teach them how our projects work, and a coordinator that runs them together. I use Claude Code, Codex and GitHub Copilot.',
        highlights: [
          'New features for a live, real time React application, and made its screens render faster.',
          'Single sign on, so staff log in once with their company account (Active Directory and Azure AD).',
          'Upgraded an older app from React 16 to React 18 and fixed all of its security warnings.',
          'Moved our Docker images to the newer Artifact Registry on Google Cloud.',
          'Led the switch to a clearer Git branching model (GitFlow) for a large shared codebase.',
        ],
        skills: ['AI agents', 'Claude Code', 'Codex', 'GitHub Copilot', 'React', 'Redux', 'WebSocket', 'Azure AD', 'Google Cloud'],
      },
      {
        title: 'Analyst Programmer',
        period: 'Aug 2022 to Sep 2024',
        summary: 'Consultant on site, working on both the front end and the back end of a large real time system.',
        highlights: [
          'A public web app in React that shows live countdowns and event status, updated instantly.',
          'A Windows desktop app (Electron) that securely uploads large image files of 70 to 140 MB in the background.',
          'Reusable React components for a large internal system, built to stay fast with very large amounts of data.',
          'APIs in Node.js and MongoDB that let customers receive live event updates.',
          'Monitoring dashboards in Grafana, and on call support for the live system.',
        ],
        skills: ['TypeScript', 'React', 'PWA', 'Electron', 'Node.js', 'MongoDB', 'WebSocket', 'Grafana'],
      },
    ],
  },
  {
    company: 'Gateway Group of Companies',
    location: 'Ahmedabad, India',
    period: '2018 to 2022',
    roles: [
      {
        title: 'Analyst Programmer',
        period: 'Feb 2021 to Aug 2022',
        summary: 'Fast tracked in February 2021: promoted from Software Engineer to Senior Software Engineer, and to Analyst Programmer the same month, for meeting every one of my key result areas (KRAs).',
        highlights: [
          'A live dashboard in React that follows many events at the same time.',
          'Sign in and user permissions connected to the company user directory (LDAP).',
          'A platform for testing web and mobile apps, with test reports and a video of every test run.',
          'A social media monitoring app that collects public mentions of brands and products and runs sentiment analysis on them.',
        ],
        skills: ['React', 'Redux', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'Vue.js', 'AWS', 'LDAP'],
      },
      {
        title: 'Software Engineer',
        period: 'Aug 2018 to Feb 2021',
        highlights: [
          'A digital scoring system for axe throwing competitions: group games, rounds and automatic winner selection.',
          'The front end of a tool that finds exact vehicle details from a web API.',
          'A system for selling new and recycled car parts that cut down a lot of manual work.',
        ],
        skills: ['Angular', 'Node.js', 'Laravel', 'MySQL', 'Kendo UI', 'AWS'],
      },
      {
        title: 'Project Trainee',
        period: 'Jan 2018 to Aug 2018',
        highlights: ['An event platform with event hosting, ticket booking and entertainment news.'],
        skills: ['Angular', 'ASP.NET', 'Entity Framework', 'AWS'],
      },
    ],
  },
];

export const earlyExperience = [
  {
    title: 'Summer Trainee',
    company: 'Integrated Test Range, DRDO',
    period: 'Jun 2017',
    description:
      'Built an online mission data management system for the Central Data Processing Division of the Defence Research and Development Organisation, and learned how missile test flows are run.',
  },
  {
    title: 'Student Intern',
    company: 'Birla Tyre Limited, Balasore',
    period: 'May 2017',
    description:
      'Studied the tyre production system end to end and worked with the electronic data processing team on network setup and troubleshooting.',
  },
];

export const education = {
  school: 'Centurion University of Technology and Management',
  degree: 'B.Tech, Computer Science Engineering',
  location: 'Bhubaneswar, India',
  period: '2014 to 2018',
};

// Newest first. Exam certifications and completed courses; `kind` says which one it is.
export interface Certification {
  title: string;
  issuer: string;
  kind: string;
  date: string;
  url?: string;
}

export const certifications: Certification[] = [
  {
    title: 'Building with the Claude API',
    issuer: 'Anthropic',
    kind: 'Course completion',
    date: 'January 2027',
    url: 'https://academy.claude.com/verify/ced8c2bf7c1609a944b0bafcf46ec689',
  },
];

export const skills = [
  { group: 'AI', items: ['AI agents and orchestration', 'Claude Code', 'Codex', 'GitHub Copilot', 'Claude API', 'Model Context Protocol', 'RAG and hybrid search', 'Embeddings and reranking', 'Retrieval evaluation', 'Kong AI Gateway', 'OpenRouter', 'Ollama'] },
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
  { group: 'Frontend', items: ['React', 'Redux', 'Next.js', 'Angular', 'Vue.js', 'Astro', 'Tailwind CSS', 'Progressive Web Apps', 'Electron'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST and GraphQL', 'WebSockets and Socket.IO', 'Long polling', 'Zod', 'Java'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'DynamoDB', 'Oracle', 'numpy'] },
  { group: 'Cloud and DevOps', items: ['Google Cloud', 'AWS', 'Kubernetes', 'Docker', 'Ansible', 'Jenkins', 'GitFlow', 'Grafana', 'Azure AD and LDAP', 'Vercel'] },
];

// The current work, newest first. Shown in full on the homepage.
export const featured = [
  {
    title: 'Agent Rules Lint',
    resumeLine: 'A checker for the instruction files that AI coding tools read. It finds leaked secrets, broken links and rules that contradict each other.',
    year: '2026',
    context: 'Open source',
    description:
      'AI coding tools follow instruction files stored in a project, and those files quietly go out of date. This tool checks them for leaked secrets, links to files that no longer exist, commands that do not exist, and rules that contradict each other. It works with Claude Code, Codex, GitHub Copilot, Cursor and others. It runs from the command line, as an automatic check on GitHub, or as a plugin that checks a file right after the AI edits it.',
    tech: ['TypeScript', 'Node.js', 'Vitest', 'GitHub Actions', 'Claude Code'],
    links: [{ label: 'Source', url: 'https://github.com/kshyatisekhar-panda/agent-rules-lint' }],
    evidence: {
      kind: 'terminal',
      caption: 'Real output on the demo repository that ships with the tool.',
      lines: [
        { prompt: true, text: 'npx github:kshyatisekhar-panda/agent-rules-lint examples/messy-repo' },
        { prompt: false, text: 'CLAUDE.md 17:17  error  Import @docs/conventions.md points at a missing file' },
        { prompt: false, text: 'CLAUDE.md 8:1    warn   Uses npm, but the repo has pnpm-lock.yaml' },
        { prompt: false, text: 'AGENTS.md 4:3    warn   "Never use vitest" conflicts with "Always use Vitest"' },
        { prompt: false, text: '8 problems (1 error, 7 warnings). 3 instruction files checked.' },
      ],
    },
  },
  {
    title: 'RAG from Scratch',
    resumeLine: 'A document search system for AI, written from scratch in Python. It finds the right page for 37 of 38 test questions.',
    year: '2026',
    context: 'Open source',
    description:
      'Retrieval augmented generation (RAG) lets an AI answer questions from your own documents. I built it in about 750 lines of Python without the usual frameworks, so every step is visible. It combines keyword search with search by meaning, and I measured every version: the combined search finds the right page in the top 10 results for 37 of 38 test questions.',
    tech: ['Python', 'numpy', 'sentence-transformers', 'Claude'],
    links: [{ label: 'Source', url: 'https://github.com/kshyatisekhar-panda/rag-from-scratch' }],
    evidence: {
      kind: 'table',
      caption: 'Tested on 38 questions about the FastAPI documentation, on a laptop. hit@10 means the right page was in the top 10 results.',
      head: ['Retriever', 'hit@1', 'hit@3', 'hit@10', 'MRR', 'Latency'],
      rows: [
        ['BM25', '0.55', '0.71', '0.89', '0.659', '1 ms'],
        ['Dense', '0.66', '0.87', '0.92', '0.769', '17 ms'],
        ['Hybrid (RRF)', '0.66', '0.82', '0.97', '0.761', '20 ms'],
        ['Hybrid + rerank', '0.68', '0.92', '1.00', '0.806', '2.2 s'],
      ],
      highlight: 3,
    },
  },
  {
    title: 'Claude SEO Kit',
    resumeLine: 'A plugin that checks a website against 75 search engine (SEO) rules, fixes the problems in code and stops them coming back.',
    year: '2026',
    context: 'Plugin, version 2',
    description:
      'Give it a website and it checks 75 things that affect how well the site shows up in search engines, scores six areas and says what to fix first. It can then fix the problems in the code, add an automatic check so they do not come back, and write a report.',
    tech: ['Python', 'Claude Code', 'BeautifulSoup'],
    links: [{ label: 'Source', url: 'https://github.com/kshyatisekhar-panda/claude-seo-kit' }],
    evidence: {
      kind: 'terminal',
      caption: 'Installs from inside Claude Code. No global packages.',
      lines: [
        { prompt: true, text: '/plugin install claude-seo-kit@claude-seo-kit' },
        { prompt: true, text: '/seo-kit audit https://example.com' },
        { prompt: false, text: 'Crawl, score six areas, prioritised plan' },
        { prompt: true, text: '/seo-kit technical https://example.com' },
        { prompt: false, text: 'Indexability, canonicals, redirects, hreflang, robots.txt' },
      ],
    },
  },
  {
    title: 'Fikarutten',
    resumeLine: 'A café guide in Swedish and English to 56 cafés in four Swedish cities, built to be found on Google.',
    year: '2026',
    context: 'Live',
    description:
      'A guide in Swedish and English to 56 cafés in Stockholm, Gothenburg, Malmö and Uppsala, built to be found on Google. Every detail is checked: addresses and opening hours are never guessed, and no ratings are made up.',
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind'],
    links: [{ label: 'Visit', url: 'https://cafe-navigator-sverige.vercel.app' }],
    evidence: {
      kind: 'image',
      src: '/work/fikarutten.jpg',
      alt: 'The Fikarutten homepage: Sweden\'s best cafes, city by city, with a cardamom bun and city buttons',
      caption: 'The live site, November 2026.',
      href: 'https://cafe-navigator-sverige.vercel.app',
    },
  },
  {
    title: 'AI Governance Gateway',
    resumeLine: 'A safety layer for AI requests that hides personal data, blocks attacks, controls spending and logs every call.',
    year: '2026',
    context: 'Atlas Copco hackathon, with Kong',
    description:
      'A security checkpoint for AI. Every request to an AI model passes through it first. It hides personal data, blocks attempts to trick the model (prompt injection), keeps each team within its budget, picks the right model and keeps a full log for compliance. Built with a small team using Kong and TypeScript.',
    tech: ['Kong', 'TypeScript', 'Express', 'Docker'],
    links: [{ label: 'Source', url: 'https://github.com/kshyatisekhar-panda/ai-governance-kong' }],
    evidence: {
      kind: 'flow',
      caption: 'Every request takes the same path. Nothing reaches a model without passing both layers.',
      steps: [
        { name: 'App', detail: 'chat, case form' },
        { name: 'Kong', detail: 'auth, rate limit, prompt guard' },
        { name: 'Governance', detail: 'PII mask, budget, routing, audit' },
        { name: 'AI model', detail: 'via OpenRouter' },
      ],
    },
  },
  {
    title: 'Component Sourcing Compass',
    resumeLine: 'Tools that let an AI assistant answer questions about product parts, costs and EU chemical safety rules.',
    year: '2026',
    context: 'Atlas Copco hackathon, with Cline',
    description:
      'Tools that let an AI assistant answer manufacturing questions in plain language: what parts a product has, what it costs, and whether any part contains a substance restricted by EU REACH rules. Built with a small team using MCP, a standard way to give AI assistants access to tools and data.',
    tech: ['TypeScript', 'MCP SDK', 'Zod', 'OpenRouter'],
    links: [{ label: 'Source', url: 'https://github.com/kshyatisekhar-panda/component-sourcing-compass' }],
    evidence: {
      kind: 'chat',
      caption: 'A real exchange against the seed data, answered through the MCP tools.',
      turns: [
        { who: 'You', text: 'What components are in the Atlas Copco LE 3 and what does it cost?' },
        {
          who: 'Cline',
          text: 'The LE 3 contains an aluminium housing (1×, €42.50), a 3kW three phase motor (1×, €187.00) and 12mm brass check valves (2×, €8.25 each). BOM cost: €245.50.',
        },
      ],
    },
  },
];

// "2026, so far": active dates come from my own commits in each repo's git history.
// Re-check with: git log --author=kshyatisekhar --format=%ad --date=short
export const yearLog = {
  year: 2026,
  job: { label: 'Gateway Digital Sweden', detail: 'Senior Analyst Programmer, onsite', start: '2026-01-01' },
  rows: [
    {
      id: 'node-fetch',
      label: 'node-fetch',
      detail: 'Open pull request',
      start: '2026-03-13',
      end: '2026-03-13',
      href: 'https://github.com/node-fetch/node-fetch/pull/1879',
    },
    { id: 'ai-governance-gateway', label: 'AI Governance Gateway', detail: 'v0.7.0', start: '2026-04-22', end: '2026-05-14' },
    { id: 'component-sourcing-compass', label: 'Component Sourcing Compass', detail: 'v0.7.0', start: '2026-05-01', end: '2026-05-11' },
    { id: 'fikarutten', label: 'Fikarutten', detail: 'v1.6.0, live', start: '2026-08-16', end: '2026-11-23', ongoing: true },
    { id: 'claude-seo-kit', label: 'Claude SEO Kit', detail: 'v2.0.0', start: '2026-11-16', end: '2026-11-16' },
    { id: 'rag-from-scratch', label: 'RAG from Scratch', detail: 'v0.1.0', start: '2026-11-16', end: '2026-11-16' },
  ],
};

export const openSource = [
  {
    title: 'node-fetch',
    description:
      'Fix for issue #1853: response.json() silently replaced invalid UTF-8 bytes and parsed corrupted JSON. The fix makes decoding strict so bad input throws instead.',
    status: 'Pull request open',
    url: 'https://github.com/node-fetch/node-fetch/pull/1879',
  },
];

// Older side projects, one line each.
export const projects = [
  {
    kind: 'AI',
    title: 'Sport Feed AI',
    description: 'Answers sports questions using only live data, then checks every number in its answer against that data. Testing on made up clubs, so the AI could not answer from memory, took it from 6 to 18 correct answers out of 20.',
    tech: ['TypeScript', 'Node.js', 'Next.js', 'Tool calling', 'Vitest'],
    url: 'https://github.com/kshyatisekhar-panda/sport-feed-ai',
  },
  {
    kind: 'Progressive Web App',
    title: 'Dart Scoring App',
    description: 'A dart scoring app with several game modes, detailed statistics and full offline support, installable on any phone.',
    tech: ['TypeScript', 'React', 'Next.js', 'PWA'],
    url: 'https://github.com/kshyatisekhar-panda/dart-scoring-app',
  },
  {
    kind: 'Command line',
    title: 'Image Service',
    description: 'A terminal tool for batch image work: resize, compress, convert and optimise whole folders in one command.',
    tech: ['Node.js', 'TypeScript'],
    url: 'https://github.com/kshyatisekhar-panda/image-service',
  },
  {
    kind: 'Full stack',
    title: 'Blog App',
    description: 'A blogging platform with rich text editing on the frontend and a REST API backed by MongoDB.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    url: 'https://github.com/kshyatisekhar-panda/blog-app',
  },
  {
    kind: 'Research',
    title: 'Explore PWA',
    description: 'A working proof of concept for offline first web apps: service workers, caching strategies and background sync.',
    tech: ['JavaScript', 'Service Workers'],
    url: 'https://github.com/kshyatisekhar-panda/explore-pwa-demo',
  },
  {
    kind: 'Study notes',
    title: 'GCP Cloud Developer',
    description: 'Study plans, notes and lab walkthroughs from preparing for the Google Cloud Professional Cloud Developer exam.',
    tech: ['Cloud Run', 'GKE', 'IAM'],
    url: 'https://github.com/kshyatisekhar-panda/gcp-cloud-developer-certification',
  },
];

// All photos are the site owner's own. Exported from /originals with metadata stripped.
export const heroPhoto = {
  src: '/photos/kiruna-aurora-2400.jpg',
  srcSmall: '/photos/kiruna-aurora-1200.jpg',
  alt: 'Green northern lights swirling across a night sky',
  caption: 'Northern lights, Kiruna',
};

export const breakPhoto = {
  src: '/photos/trollstigen-2400.jpg',
  srcSmall: '/photos/trollstigen-1200.jpg',
  alt: 'The Trollstigen mountain road zigzagging down a green valley between steep cliffs',
  caption: 'Trollstigen, Norway',
};

// The photographs grid on /hobbies, one per country where possible. No faces.
export const photos = [
  { src: '/photos/trolltunga-900.jpg', alt: 'The Ringedalsvatnet fjord far below the cliffs at Trolltunga, under low cloud', location: 'Trolltunga, Norway' },
  { src: '/photos/bled-900.jpg', alt: 'The island church on Lake Bled across calm turquoise water', location: 'Lake Bled, Slovenia' },
  { src: '/photos/prague-1200.jpg', alt: 'Prague Castle and the bridge towers against an orange evening sky', location: 'Prague, Czech Republic' },
  { src: '/photos/budapest-900.jpg', alt: 'The Chain Bridge lit up at night over the Danube', location: 'Budapest, Hungary' },
  { src: '/photos/seville-1200.jpg', alt: 'The canal and curved arcades of Plaza de España under a clear blue sky', location: 'Seville, Spain' },
  { src: '/photos/bruges-900.jpg', alt: 'A quiet cobbled street of brick houses leading to a church tower', location: 'Bruges, Belgium' },
  { src: '/photos/uttarakhand-900.jpg', alt: 'A waterfall pouring over mossy rock into a pool', location: 'Uttarakhand, India' },
  { src: '/photos/abisko-aurora-1000.jpg', alt: 'Tall green aurora curtains over clouds at night', location: 'Abisko, Sweden' },
  { src: '/photos/stockholm-dusk-1400.jpg', alt: 'Orange and violet dusk sky over the Stockholm treeline', location: 'Dusk, Stockholm' },
];

export const closingPhoto = {
  src: '/photos/uae-desert-2000.jpg',
  alt: 'Sun breaking through clouds over endless dunes, a single car parked on the sand',
  location: 'The desert, UAE',
};

// Cricket. The numbers live on the CricClubs player page.
export const cricket = {
  league: 'Swedish Cricket Federation',
  position: 'All rounder',
};

// URL slug for a project title: "RAG from Scratch" -> "rag-from-scratch".
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');


// Spoken languages, as listed on LinkedIn.
export const languages = [
  { name: 'English', level: 'Full professional' },
  { name: 'Hindi', level: 'Full professional' },
  { name: 'Odia', level: 'Native' },
  { name: 'Bengali', level: 'Native' },
  { name: 'Gujarati', level: 'Elementary' },
];

// Case studies from the day job. Written from my own work record with no employer, industry,
// product or colleague names. Numbers are about my own work only.
export interface CaseStudy {
  slug: string;
  hue: string;
  title: string;
  lede: string;
  period: string;
  role: string;
  stack: string[];
  outcome: string;
  context: string;
  problem: string;
  myRole: string;
  approach: string[];
  rejected?: string;
  result: string;
  resultTable?: { measure: string; before: string; after: string }[];
  learned: string[];
  differently?: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'legacy-modernisation',
    hue: 'legacy',
    title: 'Replacing an old desktop system with a web app, one organisation at a time',
    lede: 'Rebuilding old Oracle desktop screens as a modern web app, and adding new organisations without breaking the one already using it.',
    period: '2025 to now',
    role: 'Senior developer, now leading the rollout to new organisations',
    stack: ['React', 'MUI', 'TypeScript', 'Node.js', 'Express', 'Oracle and PL/SQL', 'Turborepo', 'OpenAPI and Orval', 'Vitest', 'Playwright'],
    outcome: "A second organisation went live without any change to the first organisation's code.",
    context:
      'Staff rely on old Oracle desktop screens on their busiest days. We are replacing them with a web app that uses the same database, and rolling it out to four organisations that each have their own rules.',
    problem:
      'Each organisation has its own rules for checks, scoring, statistics and reports. Copying the screens for each one would mean four times the upkeep, and changing shared code could break an organisation that already depends on it.',
    myRole:
      'I built the registration screens, their APIs and the step that saves final results, and I now lead the rollout to new organisations. The wider team owns the rest of the system.',
    approach: [
      'Use the old system as the specification. I collected its code and database setup and wrote down how each screen behaves before rebuilding it.',
      'Keep every difference between organisations in settings, not spread through the code. Each organisation gets its own checks, scoring and statistics.',
      'Make saving final results one safe step: required checks, warnings, follow up updates and a final lock all succeed together or not at all.',
      'Only ever add code for a new organisation, so the one already live is never touched.',
      'Design for the people using it: fast keyboard entry, clear colours so nobody mistakes the live system for the test one, and nothing lost on a page reload.',
      'Generate the front end code that talks to the API from the API description, so the two can never fall out of step.',
    ],
    rejected: 'Copying the screens for each organisation, or adding special cases all through the shared code. Both would have made every change risky for organisations already live.',
    result:
      "A second organisation now runs with its own rules, texts and PDF reports, and the first organisation's code did not change at all.",
    learned: [
      'When replacing an old system, the old code is the specification. Writing down how it behaves first saved most of the rework.',
    ],
  },
  {
    slug: 'real-time-platform',
    hue: 'realtime',
    title: 'From hardware signals to live screens',
    lede: 'Six and a half years on a real time system: taking in live signals from hardware, keeping staff screens in sync, and updating public screens nobody can reach.',
    period: '2020 to now',
    role: 'Developer from the first launch, later the main maintainer. Built the public display app from scratch and owned it.',
    stack: ['TypeScript', 'Node.js', 'Express', 'React', 'Redux Toolkit', 'Socket.IO', 'ws', 'RabbitMQ', 'MongoDB', 'PWA and Workbox', 'Prometheus', 'Grafana', 'Docker', 'Kubernetes'],
    outcome: 'Live signals reach staff and public screens within moments, and I caught a monitoring problem before it took the live system down.',
    context:
      'Hardware on site sends signals during live events. Each signal has to be checked, shared, shown to staff in real time, confirmed, and then shown to the public.',
    problem:
      'Keeping live data the same for every user is hard: many early bugs were simply "the second user does not see the update". Some screens also run on machines that nobody can reach to update by hand.',
    myRole:
      'I worked on taking in the signals and on the staff dashboard from the first launch, and later maintained them. I built the public countdown display app from scratch and owned it.',
    approach: [
      'A Windows service reads the hardware data and sends each event to our API. A simulator replays a full event day, so testing does not need the real hardware.',
      'An event API with a message queue (RabbitMQ) and a MongoDB database that sends each change to the screens that need it.',
      'The staff dashboard in React with live updates, and access controlled by the company login (Active Directory).',
      'The public display app: a service that keeps a live connection open and reconnects by itself, and an installable web app that picks up new releases automatically.',
      'Monitoring with Prometheus and Grafana across all the services.',
    ],
    result:
      'The system has run from its first launch to today. The display app scores above 90 for accessibility in Google Lighthouse, moved to a faster modern build setup (Vite), and updates itself. I also found and fixed a monitoring setting that was slowly using up memory on the live servers, before it caused an outage.',
    learned: [
      'Correct timestamps, events that are safe to receive twice and one source of truth matter more than raw speed.',
      'Getting updates onto installed screens is a feature of its own. Without a plan for it, people stay on old versions for weeks.',
      'Monitoring only helps if someone reads it.',
    ],
  },
  {
    slug: 'ai-delivery-workflow',
    hue: 'agents',
    title: 'How I work with a team of AI agents',
    lede: 'How I set up Claude Code as one lead agent with nine specialist helpers, what it changed in my work, and what got harder.',
    period: 'Late 2025 to now',
    role: 'Designed it and use it every day',
    stack: ['Claude Code', 'Subagents', 'Skills', 'Hooks', 'MCP', 'Headless sessions', 'Node.js'],
    outcome: 'I now finish 13.3 pull requests a month instead of 9.4, and they are whole features rather than small fixes.',
    context:
      'I started by using AI as a helper in my code editor. The results were uneven, I kept giving the same corrections, and when it reviewed its own work it usually agreed with itself.',
    problem:
      'The AI model itself was rarely the problem. The problem was what it knew before it started, and that nothing stopped it from doing something unsafe.',
    myRole: 'A workflow I designed, built and use on every task. Two parts of it are now ready to share with my team.',
    approach: [
      'One lead agent talks to me, keeps track of decisions and hands narrow jobs to nine specialist agents, each with its own instructions and tools.',
      'The size of the task decides how much is handed out. A small fix uses one agent. Rebuilding an old screen starts with a written, reviewed description of how it behaves.',
      'A short notes file per task carries the context between agents, so nothing depends on chat history.',
      'Match the model to the cost of a mistake: a small, cheap model for lookups, and the strongest model only where a wrong answer means rework.',
      'Safety rules stop the agents from reading secrets, changing sensitive files or running risky commands. Nothing is published without my approval.',
      'An automatic reviewer checks each pull request twice, once for code quality and once for security, and writes a report for me to read.',
    ],
    result: 'Twelve months before against thirteen months with the workflow:',
    resultTable: [
      { measure: 'Merged pull requests a month', before: '9.4', after: '13.3' },
      { measure: 'Median pull request size (lines)', before: '28', after: '192' },
      { measure: 'Tickets resolved a month', before: '8.0', after: '12.3' },
      { measure: 'Review comments per pull request', before: '1.1', after: '2.6' },
    ],
    learned: [
      'Good context beats clever prompts. The biggest gains came from what the agent knows before it starts.',
      'If I give the same correction twice, I write it down as a rule, so I never give it a third time.',
      'Never let an agent review its own work.',
    ],
    differently: [
      'I let pull requests grow too big to review well. Splitting large changes into smaller, linked pull requests is the next step.',
      'I did not measure which model does best at each task. Testing them on past tasks comes next.',
      'I built a lot for myself before sharing any of it with the team.',
    ],
  },
];
