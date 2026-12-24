import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import { experience } from '../data/experience';
import { META } from '../data/constants';
import HeroShaderCanvas from '../components/HeroShaderCanvas';
import ScrollReveal from '../components/ScrollReveal';

const TICKER_ITEMS = [
  'AI Agent Systems',
  'GAAP Double-Entry Ledgers',
  'MCP (JSON-RPC 2.0)',
  'PostgreSQL Row-Level Security',
  'Hybrid RAG (BGE-M3 + Qdrant)',
  'HITL Approval Flows',
  'Go · Rust · Python · TypeScript',
  'Chaos & Race Verification',
];

const VERIFIED_STATS = [
  { value: '3 / 3', label: 'Flagship repos passing CI' },
  { value: '17.6K+', label: 'HF dataset downloads' },
  { value: '80%', label: 'Edge LLM latency cut' },
  { value: '6 mo', label: 'Production AI internship' },
];

const Home = () => {
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="relative"
    >
      {/* TICKER WITH WCAG PAUSE/PLAY CONTROL */}
      <div className="border-b border-border overflow-hidden py-[0.65rem] px-[2.5rem] max-md:px-[1.2rem] flex items-center gap-4">
        <div className="flex-1 overflow-hidden">
          <div
            className={`marquee-track gap-[2.2rem] whitespace-nowrap font-mono text-[0.72rem] tracking-[0.09em] uppercase opacity-70 ${
              motionPaused ? 'is-paused' : ''
            }`}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex gap-[2.2rem] pr-[2.2rem]" aria-hidden={dup === 1}>
                {TICKER_ITEMS.map((item) => (
                  <React.Fragment key={`${dup}-${item}`}>
                    <span>{item}</span>
                    <span className="opacity-40">·</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMotionPaused((p) => !p)}
          className="shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.08em] px-2.5 py-1 rounded-full border border-border opacity-65 hover:opacity-100 transition-opacity"
        >
          {motionPaused ? 'Play motion' : 'Pause motion'}
        </button>
      </div>

      {/* HERO WITH FIGMA-PORTED 60FPS WEBGL SHADER */}
      <section className="relative overflow-hidden border-b border-border pt-[5.5rem] px-[2.5rem] pb-[4.5rem] max-md:pt-[3.5rem] max-md:px-[1.2rem] max-md:pb-[3rem]">
        <HeroShaderCanvas paused={motionPaused} />

        <div className="relative z-10 max-w-[1160px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-[0.74rem] tracking-[0.14em] uppercase opacity-75 mb-[2rem] flex items-center gap-[0.65rem] before:content-[''] before:inline-block before:w-[20px] before:h-[1px] before:bg-current"
          >
            Backend &amp; AI Systems Engineer · Open to Bangalore
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.75rem,7.2vw,6.25rem)] font-extrabold leading-[0.96] tracking-[-0.04em] mb-[2.2rem] max-w-[940px]"
          >
            Production AI agents,{' '}
            <em className="italic font-[Georgia,serif] font-normal">verified</em>{' '}
            end to end.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-[1.8rem]"
          >
            <p className="text-[1rem] leading-[1.7] opacity-80 max-w-[560px]">
              Final-year CS (AI &amp; ML) engineer building multi-tenant AI platforms, double-entry billing ledgers, MCP &amp; OAuth 2.0 integrations, and human-in-the-loop approval flows in Python, Go, Rust, SQL, and TypeScript.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', visualDuration: 0.22, bounce: 0.1 }}
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 bg-fg text-bg font-display text-[0.8rem] font-bold tracking-[0.05em] uppercase py-[0.8rem] px-[1.6rem] rounded-full transition-opacity hover:opacity-90"
                >
                  <span>Explore work</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', visualDuration: 0.22, bounce: 0.1 }}
              >
                <a
                  href={META.liveApp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-bg/70 backdrop-blur-sm border border-border text-fg font-display text-[0.8rem] font-bold tracking-[0.05em] uppercase py-[0.8rem] px-[1.5rem] rounded-full hover:bg-fg hover:text-bg transition-colors"
                >
                  <span>Live: Nexus AI</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VERIFIED METRICS STRIP */}
      <section aria-label="Verified highlights" className="grid grid-cols-4 border-b border-border max-md:grid-cols-2">
        {VERIFIED_STATS.map((stat, idx) => (
          <ScrollReveal
            key={stat.label}
            delay={idx * 0.05}
            className={`p-[2rem_2.2rem] max-md:p-[1.5rem_1.2rem] border-r border-border last:border-r-0 max-md:border-b ${
              idx % 2 === 1 ? 'max-md:border-r-0' : ''
            } ${idx >= 2 ? 'max-md:border-b-0' : ''}`}
          >
            <div className="font-display text-[2.2rem] max-md:text-[1.75rem] font-extrabold tracking-[-0.04em] leading-none">
              {stat.value}
            </div>
            <div className="font-mono text-[0.7rem] tracking-[0.07em] uppercase opacity-65 mt-2">
              {stat.label}
            </div>
          </ScrollReveal>
        ))}
      </section>

      {/* SELECTED WORK GRID */}
      <div className="flex items-center justify-between py-[1.75rem] px-[2.5rem] max-md:px-[1.2rem] border-b border-border">
        <span className="font-mono text-[0.74rem] tracking-[0.14em] uppercase opacity-70">Selected Systems</span>
        <Link
          to="/projects"
          className="font-mono text-[0.74rem] tracking-[0.12em] uppercase opacity-70 hover:opacity-100 transition-opacity"
        >
          View all ({projects.length}) →
        </Link>
      </div>

      <div className="grid grid-cols-2 border-b border-border max-md:grid-cols-1">
        {projects.slice(0, 4).map((project, idx) => {
          const accents = [
            'radial-gradient(circle at 85% 18%, rgba(56, 114, 196, 0.22), transparent 60%)',
            'radial-gradient(circle at 85% 18%, rgba(28, 152, 120, 0.20), transparent 60%)',
            'radial-gradient(circle at 85% 18%, rgba(196, 120, 62, 0.18), transparent 60%)',
            'radial-gradient(circle at 85% 18%, rgba(124, 98, 204, 0.18), transparent 60%)',
          ];

          return (
            <ScrollReveal
              key={project.id}
              delay={(idx % 2) * 0.06}
              className={`border-b border-border ${idx % 2 === 0 ? 'border-r max-md:border-r-0' : ''} ${
                idx >= 2 ? 'border-b-0 max-md:border-b' : ''
              } max-md:last:border-b-0`}
            >
              <motion.article
                whileHover={{ y: -3 }}
                transition={{ type: 'spring', visualDuration: 0.24, bounce: 0.08 }}
                style={{ backgroundImage: accents[idx % 4] }}
                className="h-full p-[2.4rem_2.5rem] max-md:p-[1.8rem_1.2rem] bg-cardBg flex flex-col justify-between gap-6 transition-colors duration-200 hover:bg-[var(--surface-hover)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-[0.7rem] tracking-[0.12em] uppercase opacity-55">
                      0{idx + 1} · {project.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.06em] px-3 py-1 rounded-full bg-fg text-bg hover:opacity-85 transition-opacity"
                        >
                          Live ↗
                        </a>
                      )}
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.06em] px-3 py-1 rounded-full border border-border hover:bg-fg hover:text-bg transition-colors"
                        >
                          Code ↗
                        </a>
                      )}
                    </div>
                  </div>

                  <h2 className="font-display text-[1.6rem] max-md:text-[1.35rem] font-bold tracking-[-0.03em] mb-3 leading-tight">
                    {project.title}
                  </h2>
                  <p className="text-[0.9rem] leading-[1.65] opacity-75">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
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
            </ScrollReveal>
          );
        })}
      </div>

      {/* EXPERIENCE & EDUCATION STRIP */}
      <div id="experience" className="flex items-center justify-between py-[1.75rem] px-[2.5rem] max-md:px-[1.2rem] border-b border-border">
        <span className="font-mono text-[0.74rem] tracking-[0.14em] uppercase opacity-70">Experience &amp; Education</span>
        <span className="font-mono text-[0.74rem] tracking-[0.12em] uppercase opacity-60">2023 – 2027</span>
      </div>

      <div className="grid grid-cols-2 border-b border-border max-md:grid-cols-1">
        {experience.filter((e) => e.id !== 'research').map((item, idx) => (
          <ScrollReveal
            key={item.id}
            delay={idx * 0.06}
            className={`p-[2.5rem] max-md:p-[1.8rem_1.2rem] ${
              idx === 0 ? 'border-r border-border max-md:border-r-0 max-md:border-b' : ''
            }`}
          >
            <div className="flex items-baseline justify-between gap-4 flex-wrap mb-2">
              <h2 className="font-display text-[1.35rem] font-bold tracking-[-0.02em]">
                {item.role}
              </h2>
              <span className="font-mono text-[0.74rem] opacity-60">{item.period}</span>
            </div>
            <div className="text-[0.88rem] font-semibold opacity-80 mb-4">{item.company}</div>
            <ul className="space-y-2.5 text-[0.88rem] leading-[1.6] opacity-75">
              {item.bullets.map((b) => (
                <li key={b} className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:opacity-60">
                  {b}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        ))}
      </div>

      {/* EXPERTISE PREVIEW */}
      <div id="about" className="flex items-center justify-between py-[1.75rem] px-[2.5rem] max-md:px-[1.2rem] border-b border-border">
        <span className="font-mono text-[0.74rem] tracking-[0.14em] uppercase opacity-70">Core Domains</span>
        <Link
          to="/expertise"
          className="font-mono text-[0.74rem] tracking-[0.12em] uppercase opacity-70 hover:opacity-100 transition-opacity"
        >
          Full stack →
        </Link>
      </div>

      <div className="grid grid-cols-4 border-b border-border max-md:grid-cols-2 max-sm:grid-cols-1">
        {skills.map((skill, index) => (
          <Link
            to="/expertise"
            key={skill.id}
            className={`p-[2rem] max-md:p-[1.5rem_1.2rem] border-r border-border transition-colors duration-200 hover:bg-[var(--surface-hover)] group ${
              index === skills.length - 1 ? 'border-r-0' : ''
            } max-md:border-b max-md:last:border-b-0 ${index % 2 === 1 ? 'max-md:border-r-0' : ''}`}
          >
            <div className="font-mono text-[0.7rem] opacity-55 tracking-[0.1em] mb-4">0{index + 1}</div>
            <div className="font-display text-[1.1rem] font-bold tracking-[-0.02em] mb-1.5">{skill.title}</div>
            <div className="text-[0.8rem] opacity-65 leading-[1.5] mb-5">{skill.summary}</div>
            <div className="font-mono text-[0.7rem] opacity-60 truncate">
              {skill.tags.slice(0, 3).join(' · ')}
            </div>
            <div className="mt-5 text-[1.1rem] opacity-50 transition-transform duration-200 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </div>
          </Link>
        ))}
      </div>

      {/* APPROACH */}
      <div className="flex items-center justify-between py-[1.75rem] px-[2.5rem] max-md:px-[1.2rem] border-b border-border">
        <span className="font-mono text-[0.74rem] tracking-[0.14em] uppercase opacity-70">How I Work</span>
      </div>

      <div className="grid grid-cols-3 border-b border-border max-md:grid-cols-1">
        {[
          {
            num: '01',
            title: 'Scope the real bottleneck',
            body: 'Start from messy data, workflow rules, and stakeholder constraints instead of abstract boilerplate.',
          },
          {
            num: '02',
            title: 'Build with safety & checks',
            body: 'Put deterministic validation, human-in-the-loop approval gates, and race/chaos tests around every agent.',
          },
          {
            num: '03',
            title: 'Ship and verify numbers',
            body: 'Deploy live with CI, audit logs, and measurable latency/accuracy checks before anyone relies on it.',
          },
        ].map((step, idx) => (
          <ScrollReveal
            key={step.num}
            delay={idx * 0.06}
            className={`p-[2.4rem_2.2rem] max-md:p-[1.8rem_1.2rem] ${
              idx < 2 ? 'border-r border-border max-md:border-r-0 max-md:border-b' : ''
            }`}
          >
            <div className="font-display text-[3rem] font-extrabold opacity-[0.12] tracking-[-0.05em] leading-none mb-3">
              {step.num}
            </div>
            <div className="font-display text-[1.05rem] font-bold tracking-[-0.01em] mb-2">{step.title}</div>
            <p className="text-[0.87rem] leading-[1.68] opacity-70">{step.body}</p>
          </ScrollReveal>
        ))}
      </div>

      {/* CTA */}
      <section className="py-[5rem] px-[2.5rem] max-md:px-[1.2rem] text-center border-b border-border">
        <ScrollReveal>
          <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-extrabold tracking-[-0.04em] leading-[0.98] mb-5">
            Let&apos;s build something <em className="italic font-[Georgia,serif] font-normal">reliable</em>
          </h2>
          <p className="text-[0.95rem] opacity-75 mb-8 max-w-[440px] mx-auto leading-[1.7]">
            Open to 6-month AI / Forward Deployed / Backend engineering internships starting Jan 2027 in Bengaluru and client sites.
          </p>
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', visualDuration: 0.22, bounce: 0.1 }}
            className="inline-block"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-fg text-bg font-display text-[0.82rem] font-bold uppercase tracking-[0.06em] py-[0.9rem] px-[2rem] rounded-full hover:opacity-90 transition-opacity"
            >
              <span>Get in touch</span>
              <span aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </ScrollReveal>
      </section>
    </motion.div>
  );
};

export default Home;
