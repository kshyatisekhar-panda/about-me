// Single source for everything the homepage and the résumé page both show.
// Edit facts here, not in the components.

export const person = {
  name: 'Kshyatisekhar Panda',
  role: 'Full Stack Developer',
  title: 'Senior Analyst, Software Development',
  employer: 'Gateway Digital Sweden AB',
  location: 'Stockholm, Sweden',
  email: 'kshyatisekhar.dev@gmail.com',
  careerStart: 2018,
  summary:
    'Full stack developer with 8+ years of experience building web applications in TypeScript, React and Node.js, deployed on Google Cloud and AWS. Worked across India and Sweden, from trainee to senior analyst, on frontends, APIs and the infrastructure underneath them.',
};

export const links = {
  github: 'https://github.com/kshyatisekhar-panda',
  linkedin: 'https://www.linkedin.com/in/kshyatisekhar-panda-589973145/',
  devto: 'https://dev.to/kshyatisekhar_panda_a6076',
  youtube: 'https://youtube.com/@imhumanpanda_',
  instagram: 'https://www.instagram.com/sportsandme_/',
  cricket: 'https://cricclubs.com/cricketse/viewPlayer.do?playerId=3361996&clubId=8318',
};

export interface Role {
  title: string;
  period: string;
  skills: string[];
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
        title: 'Senior Analyst, Software Development',
        period: 'Sep 2024 to present',
        skills: ['TypeScript', 'React', 'Node.js', 'Kubernetes', 'Agile'],
      },
      {
        title: 'Analyst, Software Development',
        period: 'Aug 2022 to Sep 2024',
        skills: ['TypeScript', 'React', 'Express.js', 'GitHub'],
      },
    ],
  },
  {
    company: 'Gateway Group of Companies',
    location: 'Ahmedabad, India',
    period: '2018 to 2022',
    roles: [
      {
        title: 'Analyst, Software Development',
        period: 'Feb 2021 to Aug 2022',
        skills: ['Node.js', 'MongoDB', 'JavaScript'],
      },
      {
        title: 'Senior Software Engineer',
        period: 'Feb 2021',
        skills: [],
      },
      {
        title: 'Software Engineer',
        period: 'Aug 2018 to Feb 2021',
        skills: ['Angular', 'JavaScript'],
      },
      {
        title: 'Project Trainee',
        period: 'Jan 2018 to Aug 2018',
        skills: ['ASP.NET', 'GitLab'],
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
  { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'HTML and CSS', 'Progressive Web Apps'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST and GraphQL', 'WebSockets', 'Java'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'Oracle', 'SQL'] },
  { group: 'Cloud and DevOps', items: ['Google Cloud', 'AWS', 'Kubernetes', 'Docker', 'Jenkins', 'Grafana', 'Turborepo'] },
  { group: 'Tools', items: ['Git and GitHub', 'Swagger', 'Postman', 'Figma'] },
  { group: 'Exploring', items: ['LLM integration', 'Next.js App Router', 'Sports analytics'] },
];

export const projects = [
  {
    kind: 'AI',
    title: 'Sport Feed AI',
    description: 'A sports news feed that pulls from free APIs and uses open source language models to summarise and analyse what is happening.',
    tech: ['TypeScript', 'Node.js', 'LLMs'],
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

export const photos = [
  { src: '/photos/abisko-aurora-1000.jpg', alt: 'Tall green aurora curtains over clouds at night', location: 'Abisko, Sweden', tall: true },
  { src: '/photos/winter-campfire-1400.jpg', alt: 'A group in hi-vis vests around a campfire on snow beside a frozen lake', location: 'Winter camp, Sweden', tall: false },
  { src: '/photos/stockholm-dusk-1400.jpg', alt: 'Orange and violet dusk sky over the Stockholm treeline', location: 'Dusk, Stockholm', tall: false },];
