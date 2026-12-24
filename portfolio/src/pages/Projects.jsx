import React, { useMemo, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { getProjectTheme } from '../data/projectThemes';
import LiquidGlassButton from '../components/LiquidGlassButton';
import OrbitShowcase from '../components/OrbitShowcase';
import OrbitProjectCard from '../components/OrbitProjectCard';
import ProjectDetailDialog from '../components/ProjectDetailDialog';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Systems' },
  { id: 'agents', label: 'AI Agents' },
  { id: 'research', label: 'Research' },
];

const Projects = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeFilter = searchParams.get('filter') || 'all';
  const [selected, setSelected] = useState(null);

  const setActiveFilter = (id) => {
    if (id === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ filter: id });
    }
  };

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  const orbitItems = useMemo(() => {
    const source =
      activeFilter === 'all'
        ? projects.filter((p) => p.featured)
        : filteredProjects;

    return source.map((project, idx) => {
      const theme = getProjectTheme(idx);
      return {
        id: String(project.id),
        title: project.title,
        subtitle: project.category,
        project,
        theme,
        content: <OrbitProjectCard project={project} />,
      };
    });
  }, [activeFilter, filteredProjects]);

  const handleSelect = useCallback((item) => {
    setSelected({ project: item.project, theme: item.theme });
  }, []);

  const handleClose = useCallback(() => {
    setSelected(null);
  }, []);

  const scrollToArchive = () => {
    document
      .getElementById('project-archive')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const filterBar = (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full glass-dock"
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
            className={`relative isolate px-4 py-1.5 rounded-full font-display text-[0.76rem] font-semibold transition-colors cursor-pointer ${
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
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen"
    >
      {/* FULL-VIEWPORT 60FPS 3D ORBIT WORK SHOWCASE */}
      <OrbitShowcase
        variant="full"
        headingAs="h1"
        ariaLabel="Selected Works interactive orbit showcase"
        eyebrow={
          activeFilter === 'all'
            ? `FEATURED ORBIT · ${orbitItems.length} OF ${projects.length} REPOS`
            : `${filters.find((f) => f.id === activeFilter)?.label?.toUpperCase()} · ${orbitItems.length} REPOS`
        }
        heading={
          <>
            Selected{' '}
            <span className="font-serif italic font-normal opacity-90">
              Works
            </span>
          </>
        }
        description="Drag, scroll, or click any orbiting system to inspect architecture, tests, and repositories."
        items={orbitItems}
        onSelect={handleSelect}
        topSlot={filterBar}
        footerAction={
          <button
            type="button"
            onClick={scrollToArchive}
            className="orbit-ctrl-btn"
          >
            <span>Index ({filteredProjects.length})</span>
            <span aria-hidden="true">↓</span>
          </button>
        }
      />

      {/* COMPLETE SCANNABLE ARCHIVE GRID */}
      <section id="project-archive" className="py-20 md:py-28 border-t border-border">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-12">
            <div>
              <h2 className="font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold tracking-[-0.035em] leading-[1.08]">
                Complete{' '}
                <span className="font-serif italic font-normal opacity-90">
                  Index
                </span>
              </h2>
              <p className="text-[0.95rem] leading-[1.7] text-fg2 max-w-[54ch] mt-2">
                Production multi-tenant platforms, autonomous AI agents, and open-source research with code and verification suites on GitHub.
              </p>
            </div>
            <span className="font-mono text-[0.74rem] text-fg2 uppercase tracking-[0.12em] tabular-nums">
              Showing {filteredProjects.length} / {projects.length}
            </span>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const palette = getProjectTheme(idx);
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

                      <h3 className="font-display text-[1.45rem] font-bold tracking-[-0.025em] mb-2.5 leading-snug">
                        {project.title}
                      </h3>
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
      </section>

      <ProjectDetailDialog
        project={selected?.project ?? null}
        theme={selected?.theme ?? null}
        onClose={handleClose}
      />
    </motion.div>
  );
};

export default Projects;
