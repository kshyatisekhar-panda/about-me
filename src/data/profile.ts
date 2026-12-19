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
    'Software developer with 8+ years of full stack experience in TypeScript, React and Node.js, six and a half of them on one real time operations platform. Since 2025 builds agent driven web development with Claude Code, Codex and GitHub Copilot: web development agents, reusable skills and an orchestrator that coordinates them. On the side builds retrieval systems, MCP tools and governed LLM gateways, typed, tested and measured. Worked across India and Sweden, from trainee to senior analyst programmer.',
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
        summary: 'Onsite consultant in Stockholm. Since 2025 my focus is agent driven web development with Claude Code, Codex and GitHub Copilot: agents that build and change web applications, skills that encode how projects are built, and an orchestrator that coordinates them.',
        highlights: [
          'New features for a real time React application with WebSocket and Redux, and faster rendering of its UI components.',
          'Single sign on between on premise Active Directory and Azure AD.',
          'Upgraded a legacy app from React 16 to React 18 and cleared its Dependabot security alerts.',
          'Moved service images from Container Registry to Artifact Registry on Google Cloud.',
          'Led the move of a monorepo from environment based branches to a GitFlow setup.',
        ],
        skills: ['AI agents', 'Claude Code', 'Codex', 'GitHub Copilot', 'React', 'Redux', 'WebSocket', 'Azure AD', 'Google Cloud'],
      },
      {
        title: 'Analyst Programmer',
        period: 'Aug 2022 to Sep 2024',
        summary: 'Onsite consultant on a real time operations platform, front end and back end.',
        highlights: [
          'A public Progressive Web App in React that shows live countdowns and event status, pushed over WebSocket with no visible delay.',
          'An Electron app for Windows servers that watches folders and uploads large images and raw files of 70 to 140 MB in the background, with JWT authentication.',
          'Custom React components for a large operations system, with lazy loading, pagination and global search over big data sets.',
          'Customer facing APIs for long polling and event subscriptions in Node.js and MongoDB.',
          'Grafana monitoring panels and on call production support.',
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
        highlights: [
          'A real time event panel in React, Redux and WebSocket that follows many live events at once.',
          'Role based routing with on premise LDAP for sign in and permissions.',
          'A web and mobile testing platform on the MERN stack, with test reports and video playback of each run.',
          'A social media monitoring app that collects public mentions of brands and products and runs sentiment analysis on them.',
        ],
        skills: ['React', 'Redux', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL', 'Vue.js', 'AWS', 'LDAP'],
      },
      {
        title: 'Senior Software Engineer',
        period: 'Feb 2021',
        skills: [],
      },
      {
        title: 'Software Engineer',
        period: 'Aug 2018 to Feb 2021',
        highlights: [
          'A digital scoring system for axe throwing competitions: group games, rounds and automatic winner selection.',
          'The front end of a vehicle identification system that finds exact vehicle data through a JSON web API.',
          'A virtual parts dismantling system on the MEAN stack that supplies new and recycled car parts with less manual work.',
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
    resumeLine: 'Linter for the instruction files coding agents read: finds leaked keys, broken imports, dead paths, missing scripts and contradicting rules. CLI, GitHub Action and Claude Code plugin.',
    year: '2026',
    context: 'Open source',
    description:
      'Coding agents follow the instruction files in a repository, and those files go stale without anyone noticing. This linter checks the files read by Claude Code, Codex, GitHub Copilot, Gemini CLI, Cursor, Windsurf and Cline for leaked keys, imports and paths that point at nothing, scripts that do not exist, the wrong package manager, files past what an agent reads, and rules that contradict each other across files. It runs as a CLI with no dependencies, as a GitHub Action, and as a Claude Code plugin that checks a file right after the agent edits it.',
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
    resumeLine: 'Hybrid BM25 and vector retrieval in about 750 lines of Python with no frameworks. Finds the right page in the top 10 for 37 of 38 eval questions.',
    year: '2026',
    context: 'Open source',
    description:
      'Retrieval augmented generation in about 750 lines of Python with no LangChain, no LlamaIndex and no vector database. BM25 and dense embeddings are fused with reciprocal rank fusion, and every step is measured: hybrid retrieval finds the right page in the top 10 for 37 of 38 eval questions.',
    tech: ['Python', 'numpy', 'sentence-transformers', 'Claude'],
    links: [{ label: 'Source', url: 'https://github.com/kshyatisekhar-panda/rag-from-scratch' }],
    evidence: {
      kind: 'table',
      caption: 'Retrieval eval on 38 labelled questions over the FastAPI docs. Laptop CPU.',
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
    resumeLine: 'Claude Code plugin that audits a site against 75 SEO checks, fixes issues in code and keeps them out with a CI check.',
    year: '2026',
    context: 'Claude Code plugin, v2',
    description:
      'Point it at a website and it crawls, runs 75 checks across six areas, scores them and says what to fix first. It can then fix the issues in your code, keep them out with a CI check and produce a branded report.',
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
    resumeLine: 'Bilingual guide to 56 cafes in four Swedish cities, built for search, with structured data limited to verified facts.',
    year: '2026',
    context: 'Live',
    description:
      'A bilingual Swedish and English guide to 56 cafes across Stockholm, Gothenburg, Malmö and Uppsala, built for search. It is strict about truth: addresses and opening hours are never guessed, no ratings are invented, and structured data only describes what has been verified.',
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
    resumeLine: 'Kong and TypeScript gateway that masks personal data, blocks prompt injection, enforces budgets and audits every LLM call.',
    year: '2026',
    context: 'Atlas Copco hackathon, with Kong',
    description:
      'A firewall for AI. Every LLM request passes through Kong and a TypeScript governance layer that masks personal data, blocks prompt injection, enforces team budgets, routes models and keeps an audit trail for compliance. Built with a small team.',
    tech: ['Kong', 'TypeScript', 'Express', 'Docker'],
    links: [{ label: 'Source', url: 'https://github.com/kshyatisekhar-panda/ai-governance-kong' }],
    evidence: {
      kind: 'flow',
      caption: 'Every request takes the same path. Nothing reaches a model without passing both layers.',
      steps: [
        { name: 'App', detail: 'chat, case form' },
        { name: 'Kong', detail: 'auth, rate limit, prompt guard' },
        { name: 'Governance', detail: 'PII mask, budget, routing, audit' },
        { name: 'LLM', detail: 'via OpenRouter' },
      ],
    },
  },
  {
    title: 'Component Sourcing Compass',
    resumeLine: 'MCP tools that let an LLM answer bill of materials, cost and EU REACH compliance questions.',
    year: '2026',
    context: 'Atlas Copco hackathon, with Cline',
    description:
      'MCP tools that let an LLM answer manufacturing questions in plain language: what is in a product, what it costs, and whether any part appears on the EU REACH list of substances of very high concern. Built with a small team on schema validated bill of materials data.',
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
    description: 'Answers sports questions only from live data, then checks every number in the answer against that data. A retrieval eval on invented clubs, so the model cannot answer from memory, took it from 6 to 18 of 20 questions it was never tuned on. Includes an agent mode where the model picks its own tools.',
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

// Countries I have travelled in. Only the count is shown on the site.
export const travel: { country: string }[] = [
  'Sweden', 'Norway', 'India', 'Spain', 'Belgium', 'Germany', 'Netherlands', 'Poland', 'Slovenia',
  'Lithuania', 'UAE', 'Romania', 'Czech Republic', 'Hungary', 'Latvia', 'Denmark', 'Finland',
].map((country) => ({ country }));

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
    title: 'Rolling out a legacy modernisation, one organisation at a time',
    lede: 'Rebuilding desktop Oracle Forms as a web app, and adding a new organisation without touching the code of the one already live.',
    period: '2025 to now',
    role: 'Senior developer, now leading the onboarding of new organisations',
    stack: ['React', 'MUI', 'TypeScript', 'Node.js', 'Express', 'Oracle and PL/SQL', 'Turborepo', 'OpenAPI and Orval', 'Vitest', 'Playwright'],
    outcome: "A second organisation went live with the first organisation's code unchanged.",
    context:
      'Operators run their busiest days on a set of desktop Oracle Forms backed by PL/SQL. We are replacing them with a web app on the same Oracle database, and rolling it out to four organisations that each have their own rules.',
    problem:
      'Every organisation differs in its validation, scoring, statistics and reports. Copying screens per organisation would multiply the maintenance by four, and changing shared code risks breaking an organisation that is already in production on its busiest day.',
    myRole:
      'I built the registration screens and APIs and the finalize flow, and I now lead the onboarding of new organisations. The wider team owns the rest of the system.',
    approach: [
      'Treat the legacy code as the specification. I built a context library of the Forms XML, PL/SQL packages and DDL, and wrote down how each form behaves before rebuilding it.',
      'Put every difference between organisations in configuration keyed by organisation. The finalize flow chooses its handlers by organisation, with each organisation\'s own validation, points, statistics and recalculations.',
      'Make the finalize step one orchestrated transaction: mandatory checks, warnings, the follow-on updates and a final lock, aware of two disciplines with different rules.',
      'Keep every change additive, so the organisation already live is never part of the diff.',
      'Design for the operators: keyboard-first result entry, environment colour schemes that make production impossible to mistake for test, and records that survive a reload.',
      'Generate frontend hooks from the OpenAPI contract with Orval, so the screens and the API cannot drift apart.',
    ],
    rejected: 'Copied screens per organisation, and if-else branches spread through shared code. Both would have made every change risky for organisations already live.',
    result:
      "A second organisation is onboarded with its own rules, protocol text and PDF reports, and the first organisation's code is unchanged.",
    learned: [
      'In a legacy port the old code is the specification. Writing its behaviour down first removed most of the rework.',
    ],
  },
  {
    slug: 'real-time-platform',
    hue: 'realtime',
    title: 'From hardware signals to live screens',
    lede: 'Six and a half years on a real time platform: ingesting live signals, keeping operators in sync, and getting releases onto screens nobody can reach.',
    period: '2020 to now',
    role: 'Developer from the first production launch, later main maintainer. Built the public display app from scratch and owned it.',
    stack: ['TypeScript', 'Node.js', 'Express', 'React', 'Redux Toolkit', 'Socket.IO', 'ws', 'RabbitMQ', 'MongoDB', 'PWA and Workbox', 'Prometheus', 'Grafana', 'Docker', 'Kubernetes'],
    outcome: 'Live signals reach operators and a public display app within moments, and a monitoring risk was caught before it took production down.',
    context:
      'On-site hardware sends signals during live events. They have to be validated, published, shown to operators in real time, confirmed, and then shown to the public.',
    problem:
      'Real time state is hard to keep consistent across users: many early bugs were simply "user 2 does not see the update". On top of that, some clients run on machines and screens that nobody can reach to update by hand.',
    myRole:
      'I worked on the ingestion and the operator dashboard from the first launch and later maintained them. I built the public countdown display app from scratch and owned it.',
    approach: [
      'A Windows service reads the hardware stream (with STX and ETX framing), parses events and posts them to an API, with a simulator that replays a full event day so nobody needs the hardware to test.',
      'An event API with one endpoint per event type, one topic per event on RabbitMQ, MongoDB with TTL, and a change subscription filtered by state.',
      'The operator dashboard in React and Redux over Socket.IO, with role based access through Active Directory and session handling that reloads roles on each event.',
      'The display app: a WebSocket service that consumes RabbitMQ topics with ping-pong keepalive and reconnect, and a React PWA with versioned service worker caching so new releases reach installed screens automatically.',
      'Prometheus metrics and Grafana gauges across the services.',
    ],
    result:
      'The platform has run from the first launch to today. The display app reached a Lighthouse accessibility score above 90, moved from Create React App to Vite on Node 24, and picks up releases on its own. I also found and fixed a metric with unbounded label cardinality that was pushing production Prometheus toward running out of memory.',
    learned: [
      'Timestamps, idempotent events and one source of truth matter more than transport speed.',
      'Getting a release onto installed clients is its own feature. Without an update strategy, users stay on old versions for weeks.',
      'Monitoring only helps if someone reads it.',
    ],
  },
  {
    slug: 'ai-delivery-workflow',
    hue: 'agents',
    title: 'A conductor and nine specialists',
    lede: 'How I organise Claude Code as a team of agents, what it changed in my work, and what got harder.',
    period: 'Late 2025 to now',
    role: 'Designed it and use it every day',
    stack: ['Claude Code', 'Subagents', 'Skills', 'Hooks', 'MCP', 'Headless sessions', 'Node.js'],
    outcome: 'Merged pull requests went from 9.4 to 13.3 a month, as whole features instead of small fixes.',
    context:
      'I started using AI as a helper in the editor. Results were uneven, I gave the same corrections again and again, and a review in the same session tended to agree with its own choices.',
    problem:
      'The model was rarely the limit. The limit was what it knew before it started, and having nothing to stop it from doing something unsafe.',
    myRole: 'A personal workflow that I designed, built and use on every ticket. Two pieces are now ready to share with the team.',
    approach: [
      'One conductor session talks to me, holds the decisions and routes narrow jobs to nine specialist subagents, each with its own model, effort level, tools and instructions.',
      'Ticket tiers decide how much is delegated. A small fix uses one agent; a legacy port writes a reviewed behaviour spec before any code.',
      'A short brief file per ticket carries the context between agents, so nothing depends on chat history.',
      'Match the model to the cost of a mistake: a small model for lookups, a mid model for text and approved plans, the strongest only where a wrong call means rework. Cheap agents gather the inputs; strong agents think about them.',
      'Hooks enforced by the harness block reading secrets, writing sensitive files and risky commands. Nothing is pushed without my approval.',
      'A background watcher reviews pull requests in two fresh headless sessions in a separate clone, one for code and one for security. It writes a report and never posts.',
    ],
    result: 'Twelve months before against thirteen months with the workflow:',
    resultTable: [
      { measure: 'Merged pull requests a month', before: '9.4', after: '13.3' },
      { measure: 'Median pull request size (lines)', before: '28', after: '192' },
      { measure: 'Tickets resolved a month', before: '8.0', after: '12.3' },
      { measure: 'Review threads per pull request', before: '1.1', after: '2.6' },
    ],
    learned: [
      'Context beats prompts. The biggest gains came from what the agent knows before it starts.',
      'A rule given twice becomes a file, so I never give it a third time.',
      'Never let the author review itself.',
    ],
    differently: [
      'I let pull requests grow too large for good review. Review is now the bottleneck, and splitting large plans into stacked pull requests is the next fix.',
      'I did not measure which model does best at each task. Evals on past tickets come next.',
      'I built a lot of personal setup before sharing any of it with the team.',
    ],
  },
];
