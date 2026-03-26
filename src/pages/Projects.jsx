// src/pages/Projects.jsx
import { Github, ExternalLink } from 'lucide-react';
import './Projects.css';

const PROJECTS = [
  {
    id: 1,
    name: 'TaskFlow',
    tagline: 'Full-stack project management app',
    description:
      'A Kanban-style project management tool built for small engineering teams. Features drag-and-drop boards, real-time updates via WebSockets, GitHub PR integration, and Slack notifications. Handles 500+ daily active users in production.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'WebSockets', 'Redis', 'Docker'],
    status: 'Production',
    github: 'https://github.com',
    demo: 'https://example.com',
    year: 2024,
    highlights: [
      'WebSocket-powered real-time sync',
      'GitHub PR ↔ task linking',
      'Role-based access control',
      'Mobile-responsive PWA',
    ],
  },
  {
    id: 2,
    name: 'PriceRadar',
    tagline: 'E-commerce price tracking engine',
    description:
      'A distributed web scraping system that monitors prices across 50+ e-commerce sites and sends alerts when items drop below a target price. Uses a queue-based architecture to scrape 100k+ products daily without getting blocked.',
    tech: ['Python', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'Playwright'],
    status: 'Production',
    github: 'https://github.com',
    demo: 'https://example.com',
    year: 2024,
    highlights: [
      '100k+ products scraped daily',
      'Anti-bot evasion techniques',
      'Email & SMS price alerts',
      'Price history charts',
    ],
  },
  {
    id: 3,
    name: 'Codebin',
    tagline: 'Minimal code snippet sharing tool',
    description:
      'A developer-focused code sharing platform with syntax highlighting for 50+ languages, expiring snippets, and a clean REST API for programmatic access. Built as an alternative to Pastebin with a focus on developer UX.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'SQLite', 'Vercel'],
    status: 'Open Source',
    github: 'https://github.com',
    demo: 'https://example.com',
    year: 2023,
    highlights: [
      'Syntax highlighting for 50+ langs',
      'Expiring / one-time snippets',
      'REST API with API keys',
      'No account required',
    ],
  },
];

export default function Projects() {
  return (
    <main className="page projects">
      <div className="container">
        <header className="projects__header">
          <p className="section-label">What I've Built</p>
          <h1 className="section-title">Projects</h1>
          <p className="projects__subtitle">
            A selection of things I've built — from production apps serving real users
            to open-source tools I use myself every day.
          </p>
        </header>

        <div className="projects__list">
          {PROJECTS.map((project, i) => (
            <article key={project.id} className="project-card fade-up" style={{ animationDelay: `${i * 0.12}s` }}>
              <div className="project-card__meta">
                <span className="tag">{project.year}</span>
                <span className={`tag ${project.status === 'Production' ? 'tag-green' : project.status === 'Open Source' ? 'tag-accent' : ''}`}>
                  {project.status}
                </span>
              </div>
              <div className="project-card__inner">
                <div className="project-card__main">
                  <h2 className="project-card__name">{project.name}</h2>
                  <p className="project-card__tagline">{project.tagline}</p>
                  <p className="project-card__desc">{project.description}</p>
                  <ul className="project-card__highlights">
                    {project.highlights.map(h => (
                      <li key={h}><span className="highlight-bullet">→</span> {h}</li>
                    ))}
                  </ul>
                  <div className="project-card__tech">
                    {project.tech.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
                <div className="project-card__actions">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                    <Github size={13} /> Source
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                    <ExternalLink size={13} /> Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Alex Chen · All projects are my own work</p>
      </footer>
    </main>
  );
}
