import Link from "next/link";

const projects = [
  ["CASE STUDY 01", "Aura Luxury Commerce", "Sub-second luxury storefronts powered by Salesforce CC with incremental edge rendering.", "react-next salesforce", true],
  ["TELEMETRY 02", "Synapse Engine", "Distributed telemetry ingest handling 250k concurrent WebSocket sessions.", "node-nest cloud", false],
  ["AI DOCUMENT PIPELINE", "Creatiview Cloud", "Enterprise OCR indexing pipeline processing millions of documents.", "cloud node-nest", false],
  ["DESIGN SYSTEM", "Verve Design System", "A multi-brand token engine and accessible React primitives adopted by 14 global teams.", "react-next design-eng", false],
  ["CREATIVE COMPUTING", "Echo Soundscape", "Spatial audio generative engine pairing WebAudio API with reactive Three.js.", "design-eng react-next", false],
  ["MOBILE WEB3 WALLET", "Kite Fintech", "Zero-trust, banking-grade mobile interface with passkeys and low-bandwidth verification.", "react-next cloud", true],
  ["MULTIPLAYER CANVAS", "Loom Canvas", "Real-time collaborative diagramming substrate with 1ms optimistic UI updates.", "react-next node-nest design-eng", true],
  ["PUBLISHING ENGINE", "Chronicle CMS", "Minimalist publishing environment for long-form editorial teams.", "react-next cloud", false],
  ["GRAPH ALGORITHM", "Atlas Optimizer", "Heuristic routing engine reducing metropolitan fleet idle time.", "node-nest cloud", false],
  ["SHADER SANDBOX", "Prism Shader Lab", "High-frequency raw GLSL playground for spectrum-reactive uniforms.", "design-eng", false],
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
        {projects.map(([label, title, description, tags, wide]) => (
          <article className={`archive-card ${wide ? "wide" : ""}`} key={title}>
            <span className="case">{label}</span>
            <div><h2>{title}</h2><p>{description}</p><div className="tags">{tags.split(" ").map((tag) => <span key={tag}>{tag}</span>)}</div></div>
          </article>
        ))}
      </section>
    </main>
  );
}
