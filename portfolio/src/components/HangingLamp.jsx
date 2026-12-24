import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useTheme } from '../hooks/useTheme';

const PULL_THRESHOLD = 26;

const HangingLamp = () => {
  const { theme, toggleTheme } = useTheme();
  const isLit = theme === 'light';

  const containerRef = useRef(null);
  const prevThemeRef = useRef(theme);
  const triggeredPullRef = useRef(false);
  const draggedPullRef = useRef(false);

  // Mouse-responsive pendulum micro-tilt + smooth spring inertia (0 React re-renders/frame)
  const targetTilt = useMotionValue(0);
  const lampRotate = useSpring(targetTilt, { stiffness: 46, damping: 11, mass: 1.05 });
  const coneShiftX = useTransform(lampRotate, [-5, 5], [22, -22]);

  // Draggable pull-chain MotionValue (stretches cord via pure GPU scaleY)
  const pullY = useMotionValue(0);
  const chainScaleY = useTransform(pullY, [0, 52], [1, 2.45]);

  // Subtle physical pendulum kick whenever theme toggles (from navbar OR lamp/chain)
  useEffect(() => {
    if (prevThemeRef.current !== theme) {
      prevThemeRef.current = theme;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced) {
        const current = targetTilt.get();
        targetTilt.set(current - 4.0);
        const t = window.setTimeout(() => {
          targetTilt.set(current);
        }, 140);
        return () => window.clearTimeout(t);
      }
    }
    return undefined;
  }, [theme, targetTilt]);

  // Gentle cursor-responsive sway while Hero is visible
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let isVisible = true;
    const node = containerRef.current;

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (!isVisible) targetTilt.set(0);
      },
      { threshold: 0.01 }
    );
    if (node) io.observe(node);

    const onPointerMove = (e) => {
      if (!isVisible || !node) return;
      const rect = node.getBoundingClientRect();
      const lampX = rect.left + rect.width / 2;
      const dx = (e.clientX - lampX) / Math.max(window.innerWidth * 0.65, 320);
      const clamped = Math.max(-1, Math.min(1, dx));
      targetTilt.set(-clamped * 2.2);
    };

    const onPointerLeave = () => {
      targetTilt.set(0);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [targetTilt]);

  const handleChainDragStart = () => {
    triggeredPullRef.current = false;
    draggedPullRef.current = false;
  };

  const handleChainDrag = (_, info) => {
    if (Math.abs(info.offset.y) > 4) {
      draggedPullRef.current = true;
    }
    if (info.offset.y >= PULL_THRESHOLD && !triggeredPullRef.current) {
      triggeredPullRef.current = true;
      toggleTheme();
    }
  };

  const handleChainDragEnd = () => {
    triggeredPullRef.current = false;
    window.setTimeout(() => {
      draggedPullRef.current = false;
    }, 60);
  };

  const handleChainClick = (e) => {
    e.stopPropagation();
    if (!draggedPullRef.current) {
      toggleTheme();
    }
  };

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute top-0 right-5 sm:right-10 lg:right-24 z-20 flex flex-col items-center select-none"
    >
      {/* Brushed ceiling canopy flush with viewport top */}
      <span
        aria-hidden="true"
        className="w-8 h-1.5 rounded-b-full relative z-20 transition-colors duration-300"
        style={{
          background: isLit
            ? 'linear-gradient(90deg, #1b1917 0%, #3d3934 45%, #1b1917 100%)'
            : 'linear-gradient(90deg, #171614 0%, #3a3632 45%, #171614 100%)',
        }}
      />

      {/* Suspended pendulum body — rotates smoothly around the ceiling pivot */}
      <motion.div
        style={{
          rotate: lampRotate,
          transformOrigin: 'top center',
          willChange: 'transform',
        }}
        className="relative flex flex-col items-center"
      >
        {/* Volumetric warm light cone swinging naturally with the lamp when ON */}
        <motion.div
          aria-hidden="true"
          style={{
            x: coneShiftX,
            opacity: isLit ? 1 : 0,
            background:
              'radial-gradient(ellipse 52% 72% at 50% 0%, rgba(255, 240, 200, 0.78) 0%, rgba(246, 222, 168, 0.30) 36%, rgba(242, 239, 232, 0) 76%)',
          }}
          className="pointer-events-none absolute top-[118px] md:top-[224px] left-1/2 -translate-x-1/2 w-[340px] md:w-[580px] h-[310px] md:h-[470px] transition-opacity duration-500 ease-out"
        />

        {/* Slender braided textile cord */}
        <span
          aria-hidden="true"
          className="w-[1.5px] h-[72px] md:h-[164px] transition-colors duration-300"
          style={{
            background: isLit
              ? 'linear-gradient(180deg, rgba(24,23,21,0.5) 0%, rgba(24,23,21,0.88) 100%)'
              : 'linear-gradient(180deg, rgba(240,237,230,0.18) 0%, rgba(240,237,230,0.44) 100%)',
          }}
        />

        {/* Sculpted Spun-Metal Pendant + Recessed Opal Bulb + Machined Brass Pull-Chain */}
        <div className="relative flex flex-col items-center -mt-px">
          <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isLit
                ? 'Turn off hanging light and switch to dark mode'
                : 'Turn on hanging light and switch to light mode'
            }
            title={
              isLit
                ? 'Click lamp or pull chain for Dark mode'
                : 'Click lamp or pull chain for Light mode'
            }
            whileHover={{ y: 2 }}
            whileTap={{ y: 5 }}
            transition={{ type: 'spring', visualDuration: 0.22, bounce: 0.2 }}
            className="pointer-events-auto group relative flex flex-col items-center cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg rounded-b-full"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 112 78"
              fill="none"
              className="w-[80px] h-[56px] md:w-[108px] md:h-[76px] overflow-visible"
            >
              <defs>
                {/* Brushed warm titanium / champagne brass collar */}
                <linearGradient id="lamp-collar-metal" x1="48" y1="0" x2="64" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#6a5e4e" />
                  <stop offset="32%" stopColor="#cfc1a9" />
                  <stop offset="65%" stopColor="#8e7f6b" />
                  <stop offset="100%" stopColor="#4c4337" />
                </linearGradient>

                {/* Spun anodized charcoal aluminum dome (rich 3D cylindrical studio lighting) */}
                <linearGradient id="lamp-dome-shell" x1="10" y1="32" x2="102" y2="38" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#141312" />
                  <stop offset="22%" stopColor="#3c3834" />
                  <stop offset="42%" stopColor="#262421" />
                  <stop offset="76%" stopColor="#171614" />
                  <stop offset="100%" stopColor="#272421" />
                </linearGradient>

                {/* Vertical dome sheen overlay for realistic curved metal */}
                <linearGradient id="lamp-dome-top-sheen" x1="56" y1="14" x2="56" y2="54" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(255, 250, 240, 0.2)" />
                  <stop offset="48%" stopColor="rgba(255, 250, 240, 0.02)" />
                  <stop offset="100%" stopColor="rgba(0, 0, 0, 0.32)" />
                </linearGradient>

                {/* Inner reflector cavity — dark matte vs warm lit brushed gold */}
                <radialGradient id="lamp-cavity-off" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#24211e" />
                  <stop offset="75%" stopColor="#11100f" />
                  <stop offset="100%" stopColor="#090908" />
                </radialGradient>
                <radialGradient id="lamp-cavity-on" cx="50%" cy="42%" r="55%">
                  <stop offset="0%" stopColor="#fff7df" />
                  <stop offset="52%" stopColor="#f6d898" />
                  <stop offset="100%" stopColor="#c99b52" />
                </radialGradient>

                {/* Opal glass globe — smoked glass (off) vs luminous warm porcelain (on) */}
                <radialGradient id="lamp-globe-off" cx="38%" cy="34%" r="64%">
                  <stop offset="0%" stopColor="#58534c" />
                  <stop offset="46%" stopColor="#2c2926" />
                  <stop offset="85%" stopColor="#171614" />
                  <stop offset="100%" stopColor="#1f1d1b" />
                </radialGradient>
                <radialGradient id="lamp-globe-on" cx="46%" cy="38%" r="60%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="55%" stopColor="#fff7df" />
                  <stop offset="90%" stopColor="#f5d48e" />
                  <stop offset="100%" stopColor="#e8ba66" />
                </radialGradient>

                {/* Clip bulb smoothly behind the curved upper lip of the metal shade */}
                <clipPath id="lamp-bulb-clip">
                  <path d="M9 53.5A47 7.5 0 0 1 103 53.5V78H9V53.5Z" />
                </clipPath>
              </defs>

              {/* 1. Turned-brass strain relief + machined socket neck */}
              <path d="M53.5 0H58.5L60 6H52L53.5 0Z" fill="url(#lamp-collar-metal)" />
              <rect x="48.5" y="5.5" width="15" height="9.5" rx="2.5" fill="url(#lamp-collar-metal)" />
              <line x1="49.5" y1="8.5" x2="62.5" y2="8.5" stroke="rgba(0,0,0,0.28)" strokeWidth="0.8" />
              <line x1="49.5" y1="11.5" x2="62.5" y2="11.5" stroke="rgba(255,255,255,0.24)" strokeWidth="0.6" />

              {/* 2. Sculpted spun-metal dome shade */}
              <path
                d="M56 14C31 14 14 29 9 53.5H103C98 29 81 14 56 14Z"
                fill="url(#lamp-dome-shell)"
              />
              <path
                d="M56 14C31 14 14 29 9 53.5H103C98 29 81 14 56 14Z"
                fill="url(#lamp-dome-top-sheen)"
              />

              {/* Soft curved metallic studio specular along upper-left shoulder */}
              <path
                d="M32 23.5C38 19 45.5 16.8 53 16.4"
                stroke="rgba(255, 250, 240, 0.34)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* 3. Recessed underside reflector cavity */}
              <ellipse
                cx="56"
                cy="53.5"
                rx="47"
                ry="7.5"
                fill={isLit ? 'url(#lamp-cavity-on)' : 'url(#lamp-cavity-off)'}
              />

              {/* Subtle chamfered metallic rim around cavity lip */}
              <path
                d="M9 53.5A47 7.5 0 0 1 103 53.5"
                stroke={isLit ? 'rgba(255, 248, 224, 0.72)' : 'rgba(240, 237, 230, 0.24)'}
                strokeWidth="0.9"
              />

              {/* 4. Recessed hand-blown opal glass bulb emerging smoothly from inside cavity */}
              <g clipPath="url(#lamp-bulb-clip)">
                <circle
                  cx="56"
                  cy="56"
                  r="14.5"
                  fill={isLit ? 'url(#lamp-globe-on)' : 'url(#lamp-globe-off)'}
                />
                {/* Delicate glass specular reflection on bulb shoulder */}
                <path
                  d="M47 54.5C47.5 51.5 50 49.5 53 49"
                  stroke={isLit ? 'rgba(255,255,255,0.9)' : 'rgba(255,252,245,0.28)'}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                {/* Subtle lower rim catchlight on smoked glass when off */}
                {!isLit && (
                  <path
                    d="M49 67.5C53 69.2 59 69.2 63 67.5"
                    stroke="rgba(240, 237, 230, 0.22)"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                  />
                )}
              </g>

              {/* Soft lower outer rim arc framing the sides cleanly without crossing the bulb */}
              <path
                d="M9 53.5C15 57.5 27 59.5 40 60.4M103 53.5C97 57.5 85 59.5 72 60.4"
                stroke={isLit ? 'rgba(255, 240, 200, 0.65)' : 'rgba(240, 237, 230, 0.16)'}
                strokeWidth="0.85"
                strokeLinecap="round"
              />
            </svg>

            {/* Exact ripple origin anchor + soft incandescent halo */}
            <span
              data-lamp-bulb="true"
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[43px] md:top-[58px] -translate-x-1/2 -translate-y-1/2 w-7 h-7 md:w-9 md:h-9 rounded-full transition-all duration-300"
              style={{
                boxShadow: isLit
                  ? '0 0 30px 12px rgba(255, 232, 174, 0.88), 0 0 78px 28px rgba(255, 222, 146, 0.45)'
                  : '0 0 20px 2px rgba(240, 237, 230, 0.05)',
                backgroundColor: isLit ? 'rgba(255, 250, 234, 0.3)' : 'transparent',
              }}
            />

            {/* Quiet hover cue */}
            <span
              aria-hidden="true"
              className="mt-2 font-mono text-[0.6rem] tracking-[0.16em] uppercase text-fg2 opacity-0 group-hover:opacity-75 group-focus-visible:opacity-75 transition-opacity duration-200 whitespace-nowrap"
            >
              {isLit ? 'Pull · Off' : 'Pull · On'}
            </span>
          </motion.button>

          {/* Machined Brushed-Brass Pull-Chain positioned cleanly outside the bulb near the right shade rim */}
          <div className="pointer-events-none absolute top-[41px] md:top-[55px] right-[9px] md:right-[13px] flex flex-col items-center">
            {/* Stretching fine cord + micro beads */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 6 36"
              fill="none"
              style={{
                scaleY: chainScaleY,
                transformOrigin: 'top center',
              }}
              className="w-[6px] h-[28px] md:h-[36px] overflow-visible"
            >
              <line
                x1="3"
                y1="0"
                x2="3"
                y2="36"
                stroke={isLit ? 'rgba(42,38,32,0.55)' : 'rgba(207,193,169,0.45)'}
                strokeWidth="0.9"
              />
              {[5, 11, 17, 23, 29, 34].map((cy) => (
                <circle
                  key={cy}
                  cx="3"
                  cy={cy}
                  r="1.1"
                  fill={isLit ? '#5b5245' : '#cfc1a9'}
                  opacity={isLit ? 0.85 : 0.72}
                />
              ))}
            </motion.svg>

            {/* Draggable machined cylindrical brass pull weight */}
            <motion.div
              drag="y"
              dragConstraints={{ top: 0, bottom: 52 }}
              dragElastic={0.14}
              dragSnapToOrigin
              dragTransition={{ bounceStiffness: 420, bounceDamping: 18 }}
              style={{ y: pullY }}
              onDragStart={handleChainDragStart}
              onDrag={handleChainDrag}
              onDragEnd={handleChainDragEnd}
              onClick={handleChainClick}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleTheme();
                }
              }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              role="button"
              tabIndex={0}
              aria-label={
                isLit
                  ? 'Pull chain to turn off light mode'
                  : 'Pull chain to turn on light mode'
              }
              title="Pull down to switch lights"
              className="pointer-events-auto -mt-1 px-3 pb-3 pt-0.5 cursor-grab active:cursor-grabbing flex flex-col items-center focus-visible:outline-2 focus-visible:outline-fg rounded-full"
            >
              {/* Turned metallic teardrop/cylinder pull weight */}
              <svg
                aria-hidden="true"
                viewBox="0 0 12 20"
                fill="none"
                className="w-[10px] h-[17px] md:w-[11px] md:h-[19px]"
              >
                <defs>
                  <linearGradient id="pull-weight-brass" x1="1" y1="0" x2="11" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor={isLit ? '#3a342c' : '#736654'} />
                    <stop offset="35%" stopColor={isLit ? '#7a6f5e' : '#e5d8c0'} />
                    <stop offset="72%" stopColor={isLit ? '#4a4339' : '#a89880'} />
                    <stop offset="100%" stopColor={isLit ? '#26221d' : '#5e5243'} />
                  </linearGradient>
                </defs>
                {/* Top tapered collar */}
                <path d="M4.2 0.5H7.8L9 4.5H3L4.2 0.5Z" fill="url(#pull-weight-brass)" />
                {/* Machined cylindrical body */}
                <rect x="2.2" y="4.2" width="7.6" height="12.2" rx="3.4" fill="url(#pull-weight-brass)" />
                {/* Subtle turned groove detail */}
                <line x1="2.8" y1="7.2" x2="9.2" y2="7.2" stroke="rgba(0,0,0,0.28)" strokeWidth="0.7" />
                <line x1="2.8" y1="13.2" x2="9.2" y2="13.2" stroke="rgba(0,0,0,0.24)" strokeWidth="0.7" />
              </svg>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HangingLamp;
