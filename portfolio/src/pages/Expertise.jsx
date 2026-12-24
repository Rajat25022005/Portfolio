import React from 'react';
import { motion } from 'motion/react';
import { skills } from '../data/skills';
import LiquidGlassButton from '../components/LiquidGlassButton';

const Expertise = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen pt-32 pb-20"
    >
      <div className="max-w-[1160px] mx-auto px-6 md:px-10">
        <div className="mb-14">
          <h1 className="font-display text-[clamp(2.6rem,6vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.04em] mb-4">
            Technical <span className="font-serif italic font-normal text-accent">Expertise</span>
          </h1>
          <p className="text-[1rem] leading-[1.7] text-fg2 max-w-[54ch]">
            Languages, agent frameworks, multi-tenant data stores, and verification tools used across my production systems and internship work.
          </p>
        </div>

        <div className="flex flex-col gap-6 mb-20">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="glass-card rounded-3xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-[1fr_1.7fr] gap-8 items-center"
            >
              <div>
                <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.025em] leading-tight mb-2">
                  {skill.title}
                </h2>
                <p className="text-[0.9rem] text-fg2 leading-[1.65]">{skill.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="glass-bubble px-4 py-2 text-[0.82rem] font-medium"
                  >
                    <span className="relative z-10">{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-[2rem] px-8 py-14 text-center">
          <h2 className="font-display text-[clamp(1.8rem,4.5vw,3.2rem)] font-extrabold tracking-[-0.035em] leading-[1.06] mb-7">
            See these systems <span className="font-serif italic font-normal text-accent">in action</span>.
          </h2>
          <div className="flex justify-center gap-3.5 flex-wrap">
            <LiquidGlassButton to="/projects" variant="primary" size="lg">
              <span>Browse projects</span>
              <span aria-hidden="true">→</span>
            </LiquidGlassButton>
            <LiquidGlassButton to="/contact" variant="glass" size="lg">
              <span>Get in touch</span>
              <span aria-hidden="true">→</span>
            </LiquidGlassButton>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Expertise;
