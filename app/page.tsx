"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

const projects = [
  { label: "Featured Project", year: "2026", category: "Job Discovery Platform", title: "Jobflix — Job Search Platform", note: "A streamlined job discovery and career platform designed for fast, accessible access to relevant opportunities.", tags: ["Next.js", "React", "Web App"], mark: "Jobflix", tone: "peach", url: "https://www.jobflix.in" },
  { label: "Project 02", year: "2026", category: "Digital Platform", title: "Sharwings", note: "A polished digital experience built for a clear, responsive, and professional brand presence.", tags: ["Web Platform", "Responsive", "UI"], mark: "Sharwings", tone: "sage", url: "https://sharwings.in" },
  { label: "Project 03", year: "2026", category: "AI Application", title: "ResumeAssist AI", note: "An AI-assisted resume product for helping users create, improve, and tailor professional resumes.", tags: ["AI", "React", "Vercel"], mark: "ResumeAssist AI", tone: "stone", url: "https://resumeassist-ai.vercel.app" },
  { label: "Project 04", year: "2026", category: "Commercial Website", title: "Baraem Abu Dhabi", note: "A polished web presence for Baraem Abu Dhabi, built with clear information architecture and an accessible brand experience.", tags: ["Website", "Responsive", "Brand"], mark: "Baraem", tone: "peach", url: "https://baraemabudhabi.ae" },
];

const testimonials = [
  { quote: "Mohammad possesses the rare dual mastery of visual craft and rigorous engineering. His attention to micro-interactions and backend stability elevated our entire platform beyond expectations.", author: "Marcus Vance", role: "VP of Product at Monolith Labs", initials: "MV" },
  { quote: "Mohammad joined our team during a pivotal migration to Next.js and headless commerce. The speed, documentation rigor, and design fidelity he brought are rare and deeply valuable.", author: "Elena Rossi", role: "Head of Digital at Aster & Co.", initials: "ER" },
  { quote: "Mohammad translates ambitious product ideas into resilient systems without losing the nuance of the interface. He is both a careful engineer and a thoughtful collaborator.", author: "David Kim", role: "Founder at Loom Studio", initials: "DK" },
];

export default function Home() {
  const [testimonial, setTestimonial] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <header className="site-header">
        <Link className="brand" href="#top" aria-label="Mohammad Iqram home"><div className="monogram">MI</div><div className="brand-copy"><strong>Mohammad Iqram</strong><span>Software Engineer · NYC / Remote</span></div></Link>
        <nav className="main-nav" aria-label="Primary navigation"><Link className="active" href="#top">Overview</Link><Link href="#about">About</Link><Link href="#projects">Selected Work</Link><Link href="/projects">All Projects</Link><Link href="#testimonials">Kind Words</Link><Link href="#contact">Contact</Link></nav>
        <Link className="availability" href="#contact"><span className="status-dot" /> Available 06/26</Link>
      </header>

      <main id="top">
        <div className="watermark">IQRAM</div>
        <Link className="floating-projects" href="/projects"><span className="status-dot" /> Explore All Projects (4) <span>→</span></Link>

        <section className="hero section-pad">
          <div className="hero-grid">
            <div className="hero-copy"><div className="availability-line"><span className="status-dot" /> Available for work · 2026</div><h1>Mohammad<br /><em>Iqram.</em></h1><p className="hero-lead">Software Engineer crafting full-stack experiences — from pixel to production.</p><p className="hero-sub">I build scalable web apps, beautiful interfaces, and everything in between.</p><div className="hero-actions"><a className="button primary" href="#projects">View My Work <span>↓</span></a><a className="button secondary" href="#contact">Download Resume <span>↗</span></a></div><div className="social-row"><a href="https://github.com" aria-label="GitHub">GH</a><a href="https://linkedin.com" aria-label="LinkedIn">in</a><a href="https://x.com" aria-label="X">X</a><a href="mailto:mohammad@iqram.dev" aria-label="Email">@</a></div></div>
            <div className="resume-composition"><div className="orbit orbit-large" /><div className="orbit orbit-small" /><div className="resume-card"><div className="resume-head"><div><h2>Mohammad Iqram</h2><p>Senior Software Engineer</p></div><span>NYC / Rem</span></div><div className="experience-pill">✓ &nbsp; 6+ Years Building Systems</div><div className="skill-pills"><span>React.js</span><span>Next.js</span><span>Node.js</span><span>NestJS</span></div><p className="architecture">TypeScript · Distributed Systems · Cloud Architecture</p><div className="resume-status"><div><span className="status-dot" /> Accepting select contracts</div><span>Q2 2026</span></div></div></div>
          </div>
        </section>

        <section className="about section-pad" id="about"><div className="about-grid"><div className="about-copy"><span className="eyebrow">02 / About</span><h2>The person behind the code.</h2><p>I am a software engineer driven by an obsession with architectural balance. To me, elegant software is not merely clean code on a server; it is the seamless synergy between micro-tuned client interfaces and bulletproof distributed systems that never drop a packet.</p><p>Over the past six years, my engineering path has centered on headless enterprise commerce, real-time collaboration applications, and high-throughput data processing platforms.</p><p>Whether executing Salesforce Commerce Cloud microservices or crafting expressive design systems, I advocate for craft at every tier of the stack.</p><div className="stats"><div><strong>35+</strong><span>Production Projects</span></div><div><strong>6+</strong><span>Years Experience</span></div><div><strong>20+</strong><span>Global Clients</span></div></div></div><div className="profile-card"><div className="profile-head"><div className="portrait"><span>MI</span></div><div><h3>Mohammad Iqram</h3><p>Senior Full-Stack Engineer</p><div className="building"><span className="status-dot" /> Design systems &amp; real-time engines</div></div></div><div className="toolkit"><span className="tool-label">My Toolkit</span><div>{["HTML5","TailwindCSS","JavaScript","React.js","Next.js","NestJS","Express.js","Firebase","Node.js","Salesforce CC","PostgreSQL","GraphQL"].map((tool) => <span key={tool}>{tool}</span>)}</div></div><div className="philosophy"><span className="tool-label">Core Philosophy</span><div><div>‹/› <span>Clean Code</span></div><div>◎ <span>System Design</span></div><div>✦ <span>UI Polish</span></div><div>⌁ <span>99+ Lighthouse</span></div></div></div></div></div></section>

        <section className="projects section-pad" id="projects"><div className="section-head"><div><span className="eyebrow">03 / Work</span><h2>Things I've built.</h2><p>A selection of projects across SaaS, e-commerce, and enterprise.</p></div><div className="project-arrows"><button aria-label="Previous project" onClick={() => document.getElementById("project-slider")?.scrollBy({ left: -646, behavior: "smooth" })}>←</button><button aria-label="Next project" onClick={() => document.getElementById("project-slider")?.scrollBy({ left: 646, behavior: "smooth" })}>→</button></div></div><div className="project-slider" id="project-slider">{projects.map((project) => <article className="project-card" key={project.title}><div className="project-preview"><iframe src={project.url} title={`${project.title} live preview`} loading="lazy" referrerPolicy="no-referrer" /><div className="preview-meta"><span className="case">{project.label}</span><span className="year">{project.year}</span></div><a className="preview-open" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} in a new tab`}>↗</a></div><div className="project-copy"><h3>{project.title}</h3><p>{project.note}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href={project.url} target="_blank" rel="noopener noreferrer">Visit Live Site <span>↗</span></a></div></article>)}</div></section>

        <section className="testimonials section-pad" id="testimonials"><div className="quote-watermark">“</div><span className="eyebrow">04 / Kind Words</span><h2>What people say.</h2><blockquote>“{testimonials[testimonial].quote}”</blockquote><div className="person"><div className="avatar">{testimonials[testimonial].initials}</div><div><strong>{testimonials[testimonial].author}</strong><span>{testimonials[testimonial].role}</span></div></div><div className="testimonial-dots">{testimonials.map((item, index) => <button key={item.author} aria-label={`Show testimonial ${index + 1}`} className={testimonial === index ? "active" : ""} onClick={() => setTestimonial(index)} />)}</div></section>

        <section className="contact section-pad" id="contact"><div className="contact-grid"><div className="contact-copy"><span className="eyebrow">05 / Contact</span><h2>Let's build something together.</h2><p>Whether it's a new project, an architectural review, or just saying hi — my inbox is always open.</p><div className="contact-details"><div><b>@</b><div><span>Direct Email</span><a href="mailto:mohammad@iqram.dev">mohammad@iqram.dev</a></div></div><div><b>in</b><div><span>LinkedIn Profile</span><a href="https://linkedin.com">linkedin.com/in/mohammadiqram</a></div></div><div><b>⌖</b><div><span>Location &amp; Availability</span><strong>New York, NY · Worldwide Remote</strong></div></div></div></div><form className="contact-form" onSubmit={submitForm}>{submitted ? <div className="form-success"><strong>Message received!</strong><p>I will review your inquiry and respond within 24 hours.</p></div> : <><label>Full Name<input name="name" placeholder="Jane Doe" required /></label><label>Email Address<input name="email" type="email" placeholder="jane@company.com" required /></label><label>Project Vision / Message<textarea name="message" placeholder="Tell me about your product, timeline, or challenge..." required rows={4} /></label><button type="submit">Send Message <span>→</span></button></>}</form></div></section>
      </main>

      <footer><span>Mohammad Iqram © 2026</span><nav><a href="#top">Overview</a><a href="#projects">Selected Work</a><Link href="/projects">Ledger</Link><a href="#contact">Inquiries</a></nav><span>Crafted with care · Playfair &amp; Space Mono</span></footer>
    </>
  );
}
