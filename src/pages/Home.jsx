// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { ArrowRight, Github, Linkedin, Mail, Download } from 'lucide-react';
import './Home.css';

const SKILLS = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'REST APIs'] },
  { category: 'DevOps', items: ['Docker', 'GitHub Actions', 'Vercel', 'AWS EC2', 'Nginx'] },
  { category: 'Tools', items: ['Git', 'VSCode', 'Figma', 'Postman', 'Linear'] },
];

export default function Home() {
  return (
    <main className="page home">
      {/* Hero */}
      <section className="hero container">
        <div className="hero__content">
          <p className="section-label fade-up" style={{ animationDelay: '0.1s' }}>
            Full-Stack Developer
          </p>
          <h1 className="hero__title fade-up" style={{ animationDelay: '0.2s' }}>
            I build things<br />
            <span className="hero__title-em">for the web.</span>
          </h1>
          <p className="hero__bio fade-up" style={{ animationDelay: '0.3s' }}>
            Hi, I'm <strong>Alex Chen</strong> — a full-stack developer with 4 years of experience
            building fast, scalable, and accessible web applications. I care deeply about
            code quality, developer experience, and shipping products people love.
          </p>
          <div className="hero__actions fade-up" style={{ animationDelay: '0.4s' }}>
            <Link to="/projects" className="btn btn-primary">
              View My Work <ArrowRight size={14} />
            </Link>
            <a href="mailto:alex@example.com" className="btn btn-ghost">
              <Mail size={14} /> Get In Touch
            </a>
          </div>
          <div className="hero__social fade-up" style={{ animationDelay: '0.5s' }}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="#" className="social-link" aria-label="Download Resume">
              <Download size={18} />
            </a>
          </div>
        </div>
        <div className="hero__photo-wrap fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="hero__photo">
            <div className="hero__photo-inner">
              <span>AC</span>
            </div>
          </div>
          <div className="hero__status">
            <span className="hero__status-dot"></span>
            <span>Open to opportunities</span>
          </div>
        </div>
      </section>

      <hr className="divider container" />

      {/* Skills */}
      <section className="skills container">
        <p className="section-label">What I Work With</p>
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills__grid">
          {SKILLS.map(({ category, items }) => (
            <div key={category} className="skills__group card">
              <h3 className="skills__category">{category}</h3>
              <div className="skills__items">
                {items.map(skill => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider container" />

      {/* About strip */}
      <section className="about container">
        <div className="about__inner">
          <div>
            <p className="section-label">About Me</p>
            <h2 className="about__title">A little more about<br />who I am</h2>
          </div>
          <div className="about__text">
            <p>
              I graduated with a B.S. in Computer Science and have since worked at both
              startups and mid-sized companies. I'm most comfortable working across the full
              stack — from designing database schemas to crafting pixel-perfect UIs.
            </p>
            <p>
              Outside of work, I write about software engineering on this blog, contribute to
              open-source projects, and spend too much time optimizing my home lab setup.
            </p>
            <Link to="/projects" className="btn btn-ghost" style={{ marginTop: '1.5rem' }}>
              See My Projects <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Alex Chen · Built with React &amp; Vite · Deployed on Vercel</p>
      </footer>
    </main>
  );
}
