import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../hooks/useTheme';
import { NAV_LINKS } from '../data/constants';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[100] border-b border-border bg-bg/85 backdrop-blur-md transition-colors duration-300">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between py-[1.15rem] px-[2.5rem] max-md:py-[0.95rem] max-md:px-[1.2rem]"
      >
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-[1.08rem] font-bold tracking-[-0.02em] hover:opacity-80 transition-opacity"
        >
          Rajat <em className="italic font-[Georgia,serif] font-normal">Malik</em>
        </Link>

        <div className="flex items-center gap-[2rem] text-[0.78rem] tracking-[0.09em] uppercase max-md:hidden">
          {NAV_LINKS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`relative py-1 transition-opacity ${
                  isActive ? 'opacity-100 font-semibold' : 'opacity-65 hover:opacity-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', visualDuration: 0.28, bounce: 0.08 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-fg"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-[0.75rem]">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="bg-transparent border border-border text-fg font-display text-[0.72rem] tracking-[0.08em] uppercase py-[0.45rem] px-[0.95rem] cursor-pointer rounded-full transition-colors duration-200 hover:bg-fg hover:text-bg"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>

          <Link
            to="/contact"
            className="max-md:hidden bg-fg text-bg font-display text-[0.72rem] tracking-[0.08em] uppercase py-[0.45rem] px-[1.15rem] rounded-full font-semibold transition-opacity duration-200 hover:opacity-85"
          >
            Get in touch
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="hidden max-md:inline-flex items-center justify-center w-9 h-9 rounded-full border border-border text-fg"
          >
            <span className="text-sm font-bold">{mobileOpen ? '×' : '≡'}</span>
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
            className="md:hidden border-t border-border bg-bg"
          >
            <div className="flex flex-col px-[1.2rem] py-4 gap-3 text-[0.82rem] uppercase tracking-[0.1em]">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2 ${
                    location.pathname === item.path ? 'opacity-100 font-bold' : 'opacity-70'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
