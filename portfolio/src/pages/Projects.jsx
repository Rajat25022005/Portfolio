import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { projects } from '../data/projects';
import LiquidGlassButton from '../components/LiquidGlassButton';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Systems' },
  { id: 'agents', label: 'AI Agents' },
  { id: 'research', label: 'Research' },
];

const PROJECT_THEMES = [
  { wash: 'rgba(83, 74, 183, 0.22)', dot: '#7c74d6' },   // Indigo
  { wash: 'rgba(29, 158, 117, 0.20)', dot: '#2bbd8e' },  // Emerald
  { wash: 'rgba(216, 90, 48, 0.20)', dot: '#e4744e' },   // Terracotta
  { wash: 'rgba(136, 135, 128, 0.20)', dot: '#a8a69e' }, // Warm Stone
];

const Projects = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeFilter = searchParams.get('filter') || 'all';

  const setActiveFilter = (id) => {
    if (id === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ filter: id });
    }
  };

  const filteredProjects =
    activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen pt-32 pb-20"
    >
      <div className="max-w-[1160px] mx-auto px-6 md:px-10">
        <div className="mb-12">
          <h1 className="font-display text-[clamp(2.6rem,6vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.04em] mb-4">
            Selected <span className="font-serif italic font-normal opacity-90">Works</span>
          </h1>
          <p className="text-[1rem] leading-[1.7] text-fg2 max-w-[54ch]">
            Production multi-tenant platforms, autonomous AI agents, and open-source research with code and verification suites on GitHub.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap gap-2 p-1.5 rounded-full glass-dock mb-12"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative isolate px-5 py-2 rounded-full font-display text-[0.8rem] font-semibold transition-colors ${
                  isActive ? 'text-bg' : 'text-fg2 hover:text-fg'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', visualDuration: 0.28, bounce: 0.1 }}
                    className="absolute inset-0 rounded-full glass-bubble-primary z-0"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const palette = PROJECT_THEMES[idx % PROJECT_THEMES.length];
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${palette.wash} 0%, rgba(0, 0, 0, 0) 68%)`,
                  }}
                  className="glass-card rounded-3xl p-8 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.1em] uppercase text-fg2">
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: palette.dot }}
                        />
                        {project.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {project.links.live && (
                          <LiquidGlassButton
                            href={project.links.live}
                            target="_blank"
                            rel="noreferrer"
                            variant="primary"
                            size="sm"
                          >
                            <span>Live</span>
                            <span aria-hidden="true">↗</span>
                          </LiquidGlassButton>
                        )}
                        {project.links.github && (
                          <LiquidGlassButton
                            href={project.links.github}
                            target="_blank"
                            rel="noreferrer"
                            variant="glass"
                            size="sm"
                          >
                            <span>Code</span>
                            <span aria-hidden="true">↗</span>
                          </LiquidGlassButton>
                        )}
                      </div>
                    </div>

                    <h2 className="font-display text-[1.45rem] font-bold tracking-[-0.025em] mb-2.5 leading-snug">
                      {project.title}
                    </h2>
                    <p className="text-[0.9rem] leading-[1.68] text-fg2">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[0.7rem] px-3 py-1 rounded-full border border-border text-fg2"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Projects;
