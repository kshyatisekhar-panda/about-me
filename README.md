# about-me

The source of my personal portfolio: who I am, what I have built, and how to reach me.

**Live site:** [kshyatisekhar-panda.vercel.app](https://kshyatisekhar-panda.vercel.app)

## About me

I'm Kshyatisekhar Panda, a Senior Analyst Programmer in Stockholm with 8 years of experience building web applications in TypeScript, React and Node.js. Since 2025 my main work is building AI agents that help write and change web applications.

## What is on the site

- **Home:** a short introduction, my experience, projects, skills and how to contact me.
- **Case studies:** the bigger pieces of my day job, explained simply: the problem, what I did and the result.
- **Projects:** one page per project, each with real evidence such as test results, screenshots or terminal output.
- **Résumé:** my full CV, also as a PDF download.
- **Writing:** short articles, also published on dev.to.
- **Now:** what I am learning and building this month.
- **Hobbies:** cricket, travel and my own photographs.

## Why Astro

I have used React for years and wanted to learn something new by building with it. Astro sends plain HTML to the browser and no JavaScript unless a page needs it, so the site loads fast with no extra work. It also feels familiar coming from React, and TypeScript works out of the box.

## Tech stack

| Part        | Technology                              |
| :---------- | :-------------------------------------- |
| Framework   | Astro 6                                 |
| Language    | TypeScript (strict)                     |
| Styling     | Plain CSS with custom properties        |
| Fonts       | Instrument Serif, Inter, JetBrains Mono |
| Hosting     | Vercel (static build)                   |

## Project structure

```
src/
  data/profile.ts       Every fact on the site, in one place
  pages/                Home, résumé, now, hobbies, blog, projects and case studies
  components/           Header, footer, search and the project evidence blocks
  layouts/              The shared page shell with meta tags
  content/blog/         Blog posts in Markdown
  styles/               Site wide and homepage styles
public/
  photos/               My own photographs, resized and without metadata
  work/                 Project screenshots
```

## Run it locally

```bash
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:4321.

## License

MIT
