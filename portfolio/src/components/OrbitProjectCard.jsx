import React from 'react';

const ProjectWatermark = ({ id, category }) => {
  if (id === 1) {
    // Nexus Workplace AI: interconnected multi-service nodes
    return (
      <svg aria-hidden="true" viewBox="0 0 160 120" fill="none" className="orbit-card-watermark">
        <circle cx="80" cy="60" r="22" stroke="currentColor" strokeWidth="1" />
        <circle cx="38" cy="36" r="6" stroke="currentColor" strokeWidth="1" />
        <circle cx="122" cy="36" r="6" stroke="currentColor" strokeWidth="1" />
        <circle cx="38" cy="84" r="6" stroke="currentColor" strokeWidth="1" />
        <circle cx="122" cy="84" r="6" stroke="currentColor" strokeWidth="1" />
        <path d="M44 39L61 49M116 39L99 49M44 81L61 71M116 81L99 71" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  if (id === 2) {
    // Intelligent Mail Assistant: clean routing arcs
    return (
      <svg aria-hidden="true" viewBox="0 0 160 120" fill="none" className="orbit-card-watermark">
        <rect x="34" y="28" width="92" height="64" rx="10" stroke="currentColor" strokeWidth="1" />
        <path d="M38 34L80 66L122 34" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  if (id === 3) {
    // Companion: modular concentric rings (19 crates)
    return (
      <svg aria-hidden="true" viewBox="0 0 160 120" fill="none" className="orbit-card-watermark">
        <circle cx="80" cy="60" r="14" stroke="currentColor" strokeWidth="1" />
        <circle cx="80" cy="60" r="30" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="80" cy="60" r="46" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  if (id === 4) {
    // CodeMind: knowledge graph lattice
    return (
      <svg aria-hidden="true" viewBox="0 0 160 120" fill="none" className="orbit-card-watermark">
        <polygon points="80,20 120,44 120,76 80,100 40,76 40,44" stroke="currentColor" strokeWidth="1" />
        <line x1="80" y1="20" x2="80" y2="100" stroke="currentColor" strokeWidth="1" />
        <line x1="40" y1="44" x2="120" y2="76" stroke="currentColor" strokeWidth="1" />
        <line x1="120" y1="44" x2="40" y2="76" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  if (id === 5 || category === 'research') {
    // Latent JEPA harmonic waves
    return (
      <svg aria-hidden="true" viewBox="0 0 160 120" fill="none" className="orbit-card-watermark">
        <path d="M18 60C36 32 54 32 72 60C90 88 108 88 142 60" stroke="currentColor" strokeWidth="1" />
        <path d="M18 60C36 88 54 88 72 60C90 32 108 32 142 60" stroke="currentColor" strokeWidth="1" opacity="0.65" />
      </svg>
    );
  }

  if (id === 6 || category === 'agents') {
    // Security / agent shield contour
    return (
      <svg aria-hidden="true" viewBox="0 0 160 120" fill="none" className="orbit-card-watermark">
        <path d="M80 18L118 32V60C118 82 101 97 80 104C59 97 42 82 42 60V32L80 18Z" stroke="currentColor" strokeWidth="1" />
        <circle cx="80" cy="60" r="14" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }

  // Minimal systems grid fallback
  return (
    <svg aria-hidden="true" viewBox="0 0 160 120" fill="none" className="orbit-card-watermark">
      <circle cx="80" cy="60" r="34" stroke="currentColor" strokeWidth="1" />
      <line x1="28" y1="60" x2="132" y2="60" stroke="currentColor" strokeWidth="1" />
      <line x1="80" y1="16" x2="80" y2="104" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
};

const OrbitProjectCard = ({ project }) => {
  return (
    <div className="orbit-card-face">
      <ProjectWatermark id={project.id} category={project.category} />

      <div className="orbit-card-copy">
        <h3 className="orbit-card-title">{project.title}</h3>
        {project.tagline && (
          <p className="orbit-card-tagline">{project.tagline}</p>
        )}
      </div>
    </div>
  );
};

export default OrbitProjectCard;
