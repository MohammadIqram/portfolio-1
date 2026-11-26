import Link from "next/link";

const projects = [
  ["FEATURED PROJECT", "Jobflix", "A job discovery and career platform designed for fast, accessible access to relevant opportunities.", "nextjs react web-app", true, "https://www.jobflix.in"],
  ["PROJECT 02", "Sharwings", "A polished digital experience built for clear, responsive, and professional brand presence.", "web-platform responsive ui", false, "https://sharwings.in"],
  ["PROJECT 03", "ResumeAssist AI", "An AI-assisted resume product for creating, improving, and tailoring professional resumes.", "ai react vercel", false, "https://resumeassist-ai.vercel.app"],
  ["PROJECT 04", "Baraem Abu Dhabi", "A polished web presence with clear information architecture and an accessible brand experience.", "website responsive brand", true, "https://baraemabudhabi.ae"],
] as const;

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <header className="archive-nav">
        <Link href="/">← &nbsp; Return to Overview</Link>
        <span className="eyebrow">Archive Folio • Vol. IV</span>
      </header>
      <section className="catalogue-head">
        <div><span className="eyebrow">Index / Catalogue Raisonné · 2020 — 2026</span><h1>All <em>Projects</em></h1><p>Everything shipped — from experimental WebGL interactions to high-concurrency enterprise distributed architectures, chronicled with deliberate craft.</p></div>
        <div className="catalogue-metrics"><div><span>Production</span><strong>99.98%</strong></div><div><span>Scale Peak</span><strong>2.4M req/s</strong></div></div>
      </section>
      <section className="archive-grid">
        {projects.map(([label, title, description, tags, wide, url]) => (
          <article className={`archive-card ${wide ? "wide" : ""}`} key={title}>
            <span className="case">{label}</span>
            <div className="archive-preview"><iframe src={url} title={`${title} live preview`} loading="lazy" referrerPolicy="no-referrer" /><a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} in a new tab`}>↗</a></div>
            <div><h2>{title}</h2><p>{description}</p><div className="tags">{tags.split(" ").map((tag) => <span key={tag}>{tag}</span>)}</div><a href={url} target="_blank" rel="noopener noreferrer">Visit live site ↗</a></div>
          </article>
        ))}
      </section>
    </main>
  );
}
