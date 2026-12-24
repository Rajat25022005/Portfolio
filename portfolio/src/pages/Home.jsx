import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import { experience } from '../data/experience';
import { META } from '../data/constants';
import { getProjectTheme } from '../data/projectThemes';
import HeroShaderCanvas from '../components/HeroShaderCanvas';
import HangingLamp from '../components/HangingLamp';
import LiquidGlassButton from '../components/LiquidGlassButton';
import OrbitShowcase from '../components/OrbitShowcase';
import OrbitProjectCard from '../components/OrbitProjectCard';
import ProjectDetailDialog from '../components/ProjectDetailDialog';

const VERIFIED_STATS = [
  { value: '3 / 3', label: 'Flagship repos passing CI' },
  { value: '17.6K+', label: 'HF dataset downloads' },
  { value: '80%', label: 'Edge LLM latency cut' },
  { value: '6 mo', label: 'Production AI internship' },
];

const Home = () => {
  const [shaderPaused, setShaderPaused] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const featuredOrbitItems = useMemo(
    () =>
      projects
        .filter((p) => p.featured)
        .map((project, idx) => {
          const theme = getProjectTheme(idx);
          return {
            id: String(project.id),
            title: project.title,
            subtitle: project.category,
            project,
            theme,
            content: <OrbitProjectCard project={project} />,
          };
        }),
    []
  );

  const handleSelect = useCallback((item) => {
    setSelected({ project: item.project, theme: item.theme });
  }, []);

  const handleClose = useCallback(() => {
    setSelected(null);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* SCREEN 1: FULL-VIEWPORT LIQUID GLASS HERO */}
      <section className="relative min-h-[94svh] flex flex-col justify-between overflow-hidden">
        <HeroShaderCanvas paused={shaderPaused} />

        <div className="relative z-10 max-w-[1160px] w-full mx-auto px-6 md:px-10 pt-36 md:pt-44 pb-20 flex-1 flex flex-col justify-between gap-12">
          <HangingLamp />
          <div className="max-w-[740px]">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.85rem,6.8vw,5.6rem)] font-extrabold leading-[1.01] tracking-[-0.04em] mb-7"
            >
              AI systems built to{' '}
              <span className="font-serif italic font-normal opacity-90">hold up</span>{' '}
              in production.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-[1.06rem] md:text-[1.12rem] leading-[1.7] text-fg2 max-w-[58ch] mb-10"
            >
              Final-year CS (AI &amp; ML) engineer building multi-tenant AI agents, double-entry billing ledgers, and OAuth / MCP integrations in Python, Go, Rust, and TypeScript—verified end to end before production.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <LiquidGlassButton to="/projects" variant="primary" size="lg" magnetic>
                <span>Explore work</span>
                <span aria-hidden="true">→</span>
              </LiquidGlassButton>

              <LiquidGlassButton
                href={META.liveApp}
                target="_blank"
                rel="noreferrer"
                variant="glass"
                size="lg"
                magnetic
              >
                <span>Live: Nexus AI</span>
                <span aria-hidden="true">↗</span>
              </LiquidGlassButton>
            </motion.div>
          </div>

          {/* Quiet Hero Footer Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="pt-7 border-t border-border/80 flex items-end justify-between gap-8 flex-wrap"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-5 flex-1 max-w-[780px]">
              {VERIFIED_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-[1.65rem] font-bold tracking-[-0.03em] leading-none tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-[0.76rem] text-fg2 mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <LiquidGlassButton
              onClick={() => setShaderPaused((p) => !p)}
              size="sm"
              variant="glass"
            >
              {shaderPaused ? 'Play backdrop' : 'Pause backdrop'}
            </LiquidGlassButton>
          </motion.div>
        </div>
      </section>

      {/* SCREEN 2: SELECTED SYSTEMS — 60FPS 3D ORBIT SHOWCASE */}
      <OrbitShowcase
        variant="section"
        headingAs="h2"
        ariaLabel="Selected Systems orbit showcase"
        eyebrow={`SELECTED SYSTEMS · 0${featuredOrbitItems.length}`}
        heading={
          <>
            Selected{' '}
            <span className="font-serif italic font-normal opacity-90">
              Works
            </span>
          </>
        }
        description="Multi-tenant backends, agent runtimes, and verification suites. Drag or click any card to inspect."
        items={featuredOrbitItems}
        onSelect={handleSelect}
        footerAction={
          <Link to="/projects" className="orbit-ctrl-btn">
            <span>All {projects.length} projects</span>
            <span aria-hidden="true">→</span>
          </Link>
        }
      />

      {/* SCREEN 3: EXPERIENCE & STACK */}
      <section id="experience" className="py-20 md:py-28">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-12">
            <div>
              <h2 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold tracking-[-0.035em] leading-[1.08]">
                Experience &amp; Background
              </h2>
              <p className="text-[0.96rem] text-fg2 mt-2.5 max-w-[52ch]">
                Six months of production AI/backend internship ownership backed by core CS fundamentals.
              </p>
            </div>
            <LiquidGlassButton to="/expertise" variant="glass" size="md">
              <span>Full stack</span>
              <span aria-hidden="true">→</span>
            </LiquidGlassButton>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {experience.filter((e) => e.id !== 'research').map((item) => (
              <div key={item.id} className="glass-card rounded-3xl p-8 md:p-9 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-baseline justify-between gap-4 flex-wrap mb-1.5">
                    <h3 className="font-display text-[1.35rem] font-bold tracking-[-0.02em]">
                      {item.role}
                    </h3>
                    <span className="font-mono text-[0.75rem] text-fg2 tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <div className="text-[0.9rem] font-medium text-fg/80 mb-5">{item.company}</div>
                  <ul className="space-y-3 text-[0.9rem] leading-[1.65] text-fg2">
                    {item.bullets.map((b) => (
                      <li key={b} className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-fg/50">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                {item.id === 'education' && (
                  <div className="pt-5 border-t border-border/70 flex flex-wrap gap-2">
                    {skills[0].tags.map((lang) => (
                      <span
                        key={lang}
                        className="font-mono text-[0.7rem] px-3 py-1 rounded-full border border-border text-fg2"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 4: CALM CLOSING CTA */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1160px] mx-auto px-6 md:px-10">
          <div className="glass-card rounded-[2rem] px-8 py-16 md:py-20 text-center">
            <h2 className="font-display text-[clamp(2.1rem,5vw,3.9rem)] font-extrabold tracking-[-0.04em] leading-[1.04] mb-5">
              Let&apos;s build something{' '}
              <span className="font-serif italic font-normal opacity-90">reliable</span>.
            </h2>
            <p className="text-[0.98rem] text-fg2 max-w-[46ch] mx-auto leading-[1.7] mb-9">
              Available for 6-month Forward Deployed, AI Systems, or Backend internships starting Jan 2027 in Bengaluru and client sites.
            </p>
            <div className="flex items-center justify-center gap-3.5 flex-wrap">
              <LiquidGlassButton to="/contact" variant="primary" size="lg" magnetic>
                <span>Start a conversation</span>
                <span aria-hidden="true">→</span>
              </LiquidGlassButton>
              <LiquidGlassButton
                href="https://github.com/Rajat25022005"
                target="_blank"
                rel="noreferrer"
                variant="glass"
                size="lg"
                magnetic
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </LiquidGlassButton>
            </div>
          </div>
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

export default Home;
