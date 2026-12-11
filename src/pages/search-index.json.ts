// Built at compile time: every searchable piece of the site as a small document.
// The browser ranks these with BM25 (see components/Search.astro).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { caseStudies, slugify, featured, projects, openSource, experience, earlyExperience, education, skills, links, person } from '../data/profile';

interface Doc {
  section: string;
  title: string;
  text: string;
  url: string;
}

const stripMarkdown = (md: string) =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const GET: APIRoute = async () => {
  const docs: Doc[] = [];

  for (const p of featured) {
    docs.push({
      section: 'Projects',
      title: p.title,
      text: `${p.context}. ${p.description} Built with ${p.tech.join(', ')}.`,
      url: `/work/${slugify(p.title)}`,
    });
  }

  for (const c of caseStudies) {
    docs.push({
      section: 'Case studies',
      title: c.title,
      text: `${c.lede} ${c.context} ${c.problem} ${c.approach.join(' ')} ${c.result} ${c.learned.join(' ')} Built with ${c.stack.join(', ')}.`,
      url: `/case-studies/${c.slug}`,
    });
  }

  docs.push({
    section: 'Now',
    title: 'Now',
    text: 'What I am learning and building this month: the Claude API, evals, an MCP server, and the Claude Certified Architect exam.',
    url: '/now',
  });

  for (const o of openSource) {
    docs.push({ section: 'Open source', title: o.title, text: `${o.description} ${o.status}.`, url: o.url });
  }

  docs.push({
    section: 'Photographs',
    title: 'Photographs',
    text: 'Northern lights over Kiruna and Abisko, the Trollstigen road in Norway, winter camps and Stockholm at dusk.',
    url: '/hobbies#photographs',
  });

  for (const p of projects) {
    docs.push({ section: 'Earlier projects', title: p.title, text: `${p.description} ${p.tech.join(', ')}.`, url: p.url });
  }

  for (const employer of experience) {
    for (const role of employer.roles) {
      docs.push({
        section: 'Work',
        title: `${role.title}, ${employer.company}`,
        text: `${role.period}. ${employer.location}. ${role.skills.join(', ')}.`,
        url: '/resume',
      });
    }
  }

  for (const item of earlyExperience) {
    docs.push({ section: 'Work', title: `${item.title}, ${item.company}`, text: `${item.period}. ${item.description}`, url: '/resume' });
  }

  docs.push({
    section: 'Education',
    title: education.degree,
    text: `${education.school}, ${education.location}. ${education.period}.`,
    url: '/resume',
  });

  for (const row of skills) {
    docs.push({ section: 'Tools', title: row.group, text: row.items.join(', '), url: '/resume' });
  }

  const posts = (await getCollection('blog')).filter((post) => !post.data.draft);
  for (const post of posts) {
    docs.push({
      section: 'Writing',
      title: post.data.title,
      text: `${post.data.description} ${post.data.tags.join(' ')} ${stripMarkdown(post.body ?? '')}`.slice(0, 4000),
      url: `/blog/${post.id}`,
    });
  }

  docs.push(
    {
      section: 'Outside work',
      title: 'Cricket',
      text: 'All rounder in the Swedish Cricket Federation. Player profile on CricClubs, highlights on Instagram.',
      url: '/hobbies',
    },
    {
      section: 'Outside work',
      title: 'Photography and travel',
      text: '17 countries and 79 places: Sweden, Norway, India, Spain, Belgium, Germany, the Netherlands, Poland, Slovenia, Lithuania, the UAE, Romania, Czech Republic, Hungary, Latvia, Denmark and Finland. Photographs from Trolltunga, Lake Bled, Prague, Budapest, Seville, Bruges, Uttarakhand, Abisko and the UAE desert. Travel videos on YouTube.',
      url: '/hobbies',
    },
    {
      section: 'Contact',
      title: 'Get in touch',
      text: `Email ${person.email}. LinkedIn, GitHub, dev.to and YouTube. Based in ${person.location}.`,
      url: '/#contact',
    },
    {
      section: 'Résumé',
      title: 'Résumé',
      text: `${person.summary} Printable résumé, save as PDF.`,
      url: '/resume',
    }
  );

  return new Response(JSON.stringify({ docs, source: links.github + '/rag-from-scratch' }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
