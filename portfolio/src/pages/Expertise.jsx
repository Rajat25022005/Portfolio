import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { skills } from '../data/skills';
import ScrollReveal from '../components/ScrollReveal';

const Expertise = () => {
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
          Technical <em className="italic font-[Georgia,serif] font-normal">Expertise</em>
        </h1>
        <p className="text-[0.95rem] leading-[1.7] opacity-75 max-w-[520px]">
          Languages, agent frameworks, multi-tenant data stores, and verification tools used across my production systems and internship work.
        </p>
      </div>

      <div className="grid grid-cols-1 border-b border-border">
        {skills.map((skill, index) => (
          <ScrollReveal
            key={skill.id}
            delay={index * 0.05}
            className="grid grid-cols-[1fr_2fr] border-b border-border last:border-b-0 max-md:grid-cols-1"
          >
            <div className="p-[2.6rem_2.5rem] border-r border-border max-md:border-r-0 max-md:border-b max-md:p-[1.8rem_1.2rem]">
              <div className="font-mono text-[0.72rem] tracking-[0.12em] uppercase opacity-50 mb-3">
                0{index + 1}
              </div>
              <h2 className="font-display text-[1.75rem] font-bold tracking-[-0.03em] leading-tight mb-2">
                {skill.title}
              </h2>
              <p className="text-[0.86rem] opacity-70 leading-[1.6]">{skill.summary}</p>
            </div>
            <div className="p-[2.6rem_2.5rem] flex flex-wrap gap-2.5 items-center content-center max-md:p-[1.8rem_1.2rem]">
              {skill.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 border border-border rounded-full text-[0.82rem] font-medium tracking-[0.01em] bg-cardBg hover:bg-fg hover:text-bg transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </ScrollReveal>
        ))}
      </div>

      <section className="py-[5rem] px-[2.5rem] max-md:px-[1.2rem] text-center border-b border-border">
        <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-extrabold tracking-[-0.04em] leading-[0.98] mb-6">
          Want to see these systems <em className="italic font-[Georgia,serif] font-normal">in action?</em>
        </h2>
        <div className="flex justify-center gap-3 flex-wrap">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 bg-fg text-bg font-display text-[0.82rem] font-bold uppercase tracking-[0.06em] py-[0.85rem] px-[1.8rem] rounded-full hover:opacity-90 transition-opacity"
          >
            <span>Browse projects</span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 border border-border text-fg font-display text-[0.82rem] font-bold uppercase tracking-[0.06em] py-[0.85rem] px-[1.8rem] rounded-full hover:bg-fg hover:text-bg transition-colors"
          >
            <span>Get in touch</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </motion.div>
  );
};

export default Expertise;
