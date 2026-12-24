import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { projects } from '../data/projects';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Systems' },
  { id: 'agents', label: 'AI Agents' },
  { id: 'research', label: 'Research' },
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
      className="min-h-screen"
    >
      <div className="px-[2.5rem] pt-[4.5rem] pb-[3.5rem] border-b border-border max-md:px-[1.2rem] max-md:pt-[3rem]">
        <h1 className="font-display text-[clamp(2.8rem,7.2vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em] mb-[1.2rem]">
          Selected <em className="italic font-[Georgia,serif] font-normal">Works</em>
        </h1>
        <p className="text-[0.95rem] leading-[1.7] opacity-75 max-w-[500px]">
          Production multi-tenant systems, autonomous AI agents, and open-source research with code and verification suites on GitHub.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2.5 py-[1.6rem] px-[2.5rem] border-b border-border max-md:px-[1.2rem]"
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
              className={`relative isolate px-[1.35rem] py-[0.55rem] font-mono text-[0.74rem] font-bold uppercase tracking-[0.08em] rounded-full border transition-colors ${
                isActive ? 'text-bg border-fg' : 'text-fg border-border opacity-75 hover:opacity-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: 'spring', visualDuration: 0.28, bounce: 0.1 }}
                  className="absolute inset-0 rounded-full bg-fg z-0"
                />
              )}
              <span className="relative z-10">{filter.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-cols-2 max-md:grid-cols-1 border-b border-border">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={`p-[2.2rem_2.5rem] max-md:p-[1.6rem_1.2rem] bg-cardBg border-b border-border flex flex-col justify-between gap-5 transition-colors hover:bg-[var(--surface-hover)] ${
                idx % 2 === 0 ? 'border-r max-md:border-r-0' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-mono text-[0.7rem] tracking-[0.12em] uppercase opacity-55">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.06em] bg-fg text-bg px-3 py-1 rounded-full hover:opacity-85 transition-opacity"
                      >
                        Live ↗
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.06em] border border-border px-3 py-1 rounded-full hover:bg-fg hover:text-bg transition-colors"
                      >
                        Code ↗
                      </a>
                    )}
                  </div>
                </div>

                <h2 className="font-display text-[1.45rem] font-bold tracking-[-0.025em] mb-2.5 leading-snug">
                  {project.title}
                </h2>
                <p className="text-[0.88rem] leading-[1.65] opacity-75">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[0.68rem] px-2.5 py-1 rounded-full border border-border opacity-75"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Projects;
