import React, { useState } from 'react';
import { motion } from 'motion/react';

const HeroLogoOrb = ({ paused = false }) => {
  const [boingCount, setBoingCount] = useState(0);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[280px] md:min-h-[340px] select-none">
      {/* Subtle architectural orbital ring */}
      <motion.div
        aria-hidden="true"
        animate={paused ? { rotate: 0 } : { rotate: 360 }}
        transition={paused ? { duration: 0 } : { repeat: Infinity, ease: 'linear', duration: 36 }}
        className="absolute w-[250px] h-[250px] md:w-[290px] md:h-[290px] rounded-full pointer-events-none"
        style={{
          border: '1px dashed var(--orb-ring)',
        }}
      >
        <span
          className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
          style={{ backgroundColor: 'var(--fg)', opacity: 0.5 }}
        />
      </motion.div>

      {/* Secondary fine solid glass ring */}
      <div
        aria-hidden="true"
        className="absolute w-[206px] h-[206px] md:w-[236px] md:h-[236px] rounded-full pointer-events-none"
        style={{
          border: '1px solid var(--orb-ring)',
        }}
      />

      {/* Bouncing & Draggable Liquid-Glass RM Monogram Orb */}
      <motion.div
        key={boingCount}
        drag
        dragSnapToOrigin
        dragElastic={0.42}
        dragTransition={{ bounceStiffness: 240, bounceDamping: 14 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.93 }}
        animate={
          paused
            ? { y: 0, rotate: 0 }
            : {
                y: [0, -20, 0],
                rotate: [-1.8, 1.8, -1.8],
              }
        }
        transition={
          paused
            ? { type: 'spring', visualDuration: 0.35, bounce: 0.15 }
            : {
                y: { repeat: Infinity, duration: 4.2, ease: 'easeInOut' },
                rotate: { repeat: Infinity, duration: 5.6, ease: 'easeInOut' },
              }
        }
        onClick={() => setBoingCount((c) => c + 1)}
        role="button"
        tabIndex={0}
        aria-label="Interactive Rajat Malik monogram orb — drag or press to bounce"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setBoingCount((c) => c + 1);
          }
        }}
        className="relative z-10 w-[164px] h-[164px] md:w-[190px] md:h-[190px] rounded-full glass-orb flex items-center justify-center cursor-grab active:cursor-grabbing"
      >
        {/* Top optical glass crescent reflection */}
        <span
          aria-hidden="true"
          className="absolute top-[10px] left-[22%] right-[22%] h-[30%] rounded-full pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0.0) 100%)',
          }}
        />

        {/* Rajat Malik RM Monogram SVG */}
        <div className="relative z-10 flex flex-col items-center gap-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-12 md:w-14 md:h-14 text-fg"
          >
            <path
              d="M0.643 1.475c0 0.814 0.668 1.475 1.49 1.475H14.49c1.408 0 2.568 0.43 3.48 1.29 0.91 0.861 1.366 1.967 1.366 3.32 0 1.25 -0.456 2.274 -1.367 3.072 -0.911 0.78 -2.07 1.168 -3.479 1.168H9.12c-0.824 0 -1.491 0.66 -1.491 1.475 0 0.815 0.667 1.475 1.491 1.475h5.93l5.342 8.482c0.332 0.512 0.797 0.768 1.398 0.768 0.663 0 1.129 -0.256 1.398 -0.768 0.269 -0.533 0.217 -1.096 -0.155 -1.69l-4.753 -7.56c1.284 -0.574 2.299 -1.414 3.044 -2.52 0.746 -1.127 1.119 -2.427 1.119 -3.902 0 -1.496 -0.342 -2.807 -1.026 -3.934 -0.662 -1.127 -1.594 -2.008 -2.795 -2.643C17.42 0.327 16.044 0 14.49 0H2.134C1.311 0 0.643 0.66 0.643 1.475Z"
              fill="currentColor"
            />
          </svg>
          <span className="font-mono text-[0.68rem] tracking-[0.22em] uppercase text-fg2">
            RM · 2027
          </span>
        </div>
      </motion.div>

      {/* Dynamic shadow compressing & relaxing in sync with the bounce */}
      <motion.div
        aria-hidden="true"
        animate={
          paused
            ? { scaleX: 1, opacity: 0.7 }
            : { scaleX: [1.05, 0.76, 1.05], opacity: [0.75, 0.4, 0.75] }
        }
        transition={
          paused
            ? { duration: 0.2 }
            : { repeat: Infinity, duration: 4.2, ease: 'easeInOut' }
        }
        className="w-[128px] h-[20px] mt-8 rounded-full pointer-events-none"
        style={{ background: 'var(--orb-shadow)' }}
      />
    </div>
  );
};

export default HeroLogoOrb;
