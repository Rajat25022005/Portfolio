import React, { useState, useEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';
import { ThemeContext } from './themeContextValue';

function getLampOrigin() {
  const bulb = document.querySelector('[data-lamp-bulb="true"]');
  if (bulb) {
    const rect = bulb.getBoundingClientRect();
    const isVisible =
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > 0 &&
      rect.top < window.innerHeight;
    if (isVisible) {
      return {
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
      };
    }
  }
  // Fallback when scrolled past Hero or on another route: always radiate from ceiling lamp position above
  const containerRight = Math.min(window.innerWidth - 32, (window.innerWidth + 1160) / 2 - 72);
  return {
    cx: Math.max(window.innerWidth * 0.72, containerRight),
    cy: 96,
  };
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore blocked storage access
    }
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', theme === 'light');
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore blocked storage access
    }
    window.dispatchEvent(
      new CustomEvent('portfolio-theme-change', { detail: { theme, immediate: false } })
    );
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onSystemChange = (e) => {
      try {
        if (!localStorage.getItem('portfolio-theme')) {
          setTheme(e.matches ? 'light' : 'dark');
        }
      } catch {
        setTheme(e.matches ? 'light' : 'dark');
      }
    };
    mq.addEventListener('change', onSystemChange);
    return () => mq.removeEventListener('change', onSystemChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canRipple =
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function' &&
      !prefersReduced;

    if (!canRipple) {
      setTheme(nextTheme);
      return;
    }

    // Ripple ALWAYS starts from the hanging lamp bulb above (never from the navbar button)
    const { cx, cy } = getLampOrigin();
    const endRadius = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );

    const root = document.documentElement;
    root.classList.add('theme-rippling');

    const transition = document.startViewTransition(() => {
      root.classList.toggle('light', nextTheme === 'light');
      try {
        localStorage.setItem('portfolio-theme', nextTheme);
      } catch {
        // Ignore blocked storage access
      }
      window.dispatchEvent(
        new CustomEvent('portfolio-theme-change', {
          detail: { theme: nextTheme, immediate: true },
        })
      );
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${cx}px ${cy}px)`,
              `circle(${endRadius}px at ${cx}px ${cy}px)`,
            ],
          },
          {
            duration: 640,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Transition skipped; DOM already updated
      });

    transition.finished
      .catch(() => {})
      .finally(() => {
        root.classList.remove('theme-rippling');
      });
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
