import React from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { Link } from 'react-router-dom';

const SPRING = { type: 'spring', visualDuration: 0.24, bounce: 0.1 };
const MAGNETIC_SPRING = { stiffness: 260, damping: 20, mass: 0.45 };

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
  magnetic = false,
  className = '',
  target,
  rel,
  ariaLabel,
  ariaExpanded,
  ariaSelected,
  role,
  disabled,
}) => {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const magX = useSpring(rawX, MAGNETIC_SPRING);
  const magY = useSpring(rawY, MAGNETIC_SPRING);

  const handlePointerMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    el.style.setProperty('--gx', `${localX}px`);
    el.style.setProperty('--gy', `${localY}px`);

    if (magnetic && !disabled && rect.width > 0 && rect.height > 0) {
      const nx = (localX / rect.width - 0.5) * 2;
      const ny = (localY / rect.height - 0.5) * 2;
      rawX.set(nx * 4.5);
      rawY.set(ny * 3.5);
    }
  };

  const handlePointerLeave = () => {
    if (magnetic) {
      rawX.set(0);
      rawY.set(0);
    }
  };

  const magneticStyle = magnetic ? { x: magX, y: magY } : undefined;

  const baseClass = `glass-bubble inline-flex items-center justify-center gap-2 font-display font-semibold tracking-[-0.01em] select-none cursor-pointer ${
    variant === 'primary' ? 'glass-bubble-primary' : ''
  } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  const content = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>;

  const hoverMotion = magnetic ? { scale: 1.025 } : { scale: 1.025, y: -1.5 };

  if (to) {
    return (
      <motion.div
        style={magneticStyle}
        whileHover={hoverMotion}
        whileTap={{ scale: 0.965 }}
        transition={SPRING}
        className="inline-flex"
      >
        <Link
          to={to}
          onClick={onClick}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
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
        onPointerLeave={handlePointerLeave}
        style={magneticStyle}
        whileHover={hoverMotion}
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
      onPointerLeave={handlePointerLeave}
      style={magneticStyle}
      whileHover={disabled ? undefined : hoverMotion}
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
