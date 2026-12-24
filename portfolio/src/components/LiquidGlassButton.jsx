import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const SPRING = { type: 'spring', visualDuration: 0.24, bounce: 0.1 };

const SIZE_CLASSES = {
  sm: 'px-3.5 py-1.5 text-[0.74rem] min-h-[34px]',
  md: 'px-5 py-2.5 text-[0.82rem] min-h-[44px]',
  lg: 'px-6 py-3.5 text-[0.88rem] min-h-[48px]',
};

const LiquidGlassButton = ({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'glass',
  size = 'md',
  className = '',
  target,
  rel,
  ariaLabel,
  ariaExpanded,
  ariaSelected,
  role,
  disabled,
}) => {
  const handlePointerMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--gx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--gy', `${e.clientY - rect.top}px`);
  };

  const baseClass = `glass-bubble inline-flex items-center justify-center gap-2 font-display font-semibold tracking-[-0.01em] select-none cursor-pointer ${
    variant === 'primary' ? 'glass-bubble-primary' : ''
  } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  const content = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>;

  if (to) {
    return (
      <motion.div
        whileHover={{ scale: 1.025, y: -1.5 }}
        whileTap={{ scale: 0.965 }}
        transition={SPRING}
        className="inline-flex"
      >
        <Link
          to={to}
          onClick={onClick}
          onPointerMove={handlePointerMove}
          aria-label={ariaLabel}
          className={baseClass}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        whileHover={{ scale: 1.025, y: -1.5 }}
        whileTap={{ scale: 0.965 }}
        transition={SPRING}
        aria-label={ariaLabel}
        className={baseClass}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      whileHover={disabled ? undefined : { scale: 1.025, y: -1.5 }}
      whileTap={disabled ? undefined : { scale: 0.965 }}
      transition={SPRING}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-selected={ariaSelected}
      role={role}
      className={`${baseClass} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {content}
    </motion.button>
  );
};

export default LiquidGlassButton;
