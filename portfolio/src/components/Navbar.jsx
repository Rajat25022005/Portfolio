import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { useTheme } from '../hooks/useTheme';
import { NAV_LINKS } from '../data/constants';
import LiquidGlassButton from './LiquidGlassButton';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 inset-x-0 z-[100] pointer-events-none">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 pt-4">
        <nav
          aria-label="Primary navigation"
          className="relative overflow-hidden pointer-events-auto glass-dock rounded-full px-4 md:px-5 py-2 flex items-center justify-between gap-4"
        >
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-[0.98rem] font-bold tracking-[-0.02em] px-2 py-1 hover:opacity-80 transition-opacity whitespace-nowrap"
          >
            Rajat <span className="font-serif italic font-normal text-[1.15rem]">Malik</span>
          </Link>

          <div className="flex items-center gap-1 max-md:hidden">
            {NAV_LINKS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`relative isolate px-4 py-1.5 rounded-full text-[0.82rem] font-medium transition-colors ${
                    isActive ? 'text-bg font-semibold' : 'text-fg2 hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bubble"
                      transition={{ type: 'spring', visualDuration: 0.28, bounce: 0.08 }}
                      className="absolute inset-0 rounded-full glass-bubble-primary z-0"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <LiquidGlassButton
              onClick={toggleTheme}
              size="sm"
              variant="glass"
              ariaLabel={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </LiquidGlassButton>

            <div className="max-md:hidden">
              <LiquidGlassButton to="/contact" size="sm" variant="primary">
                Get in touch
              </LiquidGlassButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="hidden max-md:inline-flex items-center justify-center w-9 h-9 rounded-full glass-bubble text-fg"
            >
              <span className="relative z-10 text-sm font-bold">{mobileOpen ? '×' : '≡'}</span>
            </button>
          </div>

          {/* Razor-thin scroll progress hairline tucked inside bottom rim of glass dock */}
          <motion.span
            aria-hidden="true"
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className="pointer-events-none absolute bottom-0 inset-x-5 h-[1.5px] rounded-full bg-fg opacity-45"
          />
        </nav>

        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto md:hidden mt-2 glass-dock rounded-3xl p-4"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`px-4 py-3 rounded-2xl text-[0.9rem] font-medium transition-colors ${
                        isActive ? 'glass-bubble-primary text-bg font-semibold' : 'text-fg hover:bg-cardBg'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
