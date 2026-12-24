import React, { useEffect, useRef, useState } from 'react';
import './OrbitShowcase.css';

export function OrbitShowcase({
  eyebrow,
  heading,
  description,
  items,
  onSelect,
  variant = 'full',
  headingAs = 'h1',
  topSlot = null,
  footerAction = null,
  ariaLabel = 'Project showcase',
}) {
  const [paused, setPaused] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const cardRefs = useRef([]);
  const prevBlurRef = useRef([]);
  const pausedRef = useRef(paused);
  const hoverSlowRef = useRef(false);
  const nudgeVelocityRef = useRef(null);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || items.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    cardRefs.current.length = items.length;
    prevBlurRef.current = items.map(() => -1);

    let rafId = 0;
    let isVisible = true;
    let angle = 0.25;
    let velocity = 0;
    let smoothBaseSpeed = 0.2;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let curTiltX = 0;
    let curTiltY = 0;
    let lastTs = performance.now();
    let dragging = false;
    let dragMoved = false;
    let lastX = 0;
    const count = items.length;

    const layoutCards = (nowMs) => {
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const isCompact = vw < 768;
      const radiusX = isCompact
        ? Math.min(vw * 0.39, 260)
        : Math.min(vw * 0.36, 490);
      const radiusY = isCompact
        ? Math.min(vh * 0.21, 134)
        : Math.min(vh * 0.22, 188);

      // Subtle gyroscopic tilt of the background orbital guide track
      if (ringRef.current && !prefersReduced) {
        const ringPitch = 64 + curTiltY * 14;
        const ringRoll = curTiltX * 8;
        ringRef.current.style.transform = `translate(-50%, -50%) perspective(900px) rotateX(${ringPitch.toFixed(
          2
        )}deg) rotateZ(${ringRoll.toFixed(2)}deg)`;
      }

      // Dynamic banking angle when flung by drag/wheel
      const bankDeg = prefersReduced
        ? 0
        : Math.max(-11, Math.min(11, velocity * 4.8));

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const theta = angle + (i / count) * Math.PI * 2;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        // z in [-1, 1]: +1 passes in front of center text, -1 goes behind it
        const z = sinT;
        const x = cosT * radiusX + curTiltX * z * 24;
        const floatY =
          pausedRef.current || prefersReduced
            ? 0
            : Math.sin(nowMs * 0.00115 + i * 1.15) * 5.5;
        const tiltVerticalShift = curTiltY * z * 54;
        const y =
          sinT * radiusY * 0.56 +
          Math.sin(theta * 2 + i) * (vh * 0.075) +
          tiltVerticalShift +
          floatY;

        const depthNorm = (z + 1) * 0.5;
        const scale = 0.66 + depthNorm * 0.42;
        const opacity = 0.5 + depthNorm * 0.5;

        // True 3D tangential card rotation + gyroscopic pitch + kinetic spin banking
        const rotY = prefersReduced ? 0 : -cosT * 26 + curTiltX * 10;
        const rotX = prefersReduced ? 0 : sinT * 6 - curTiltY * 14;
        const rotZ = prefersReduced ? 0 : bankDeg * (0.45 + depthNorm * 0.55);

        // Center text sits at z-index: 15
        // Back cards: 2..12 (behind text) | Front cards: 18..30 (in front of text)
        const zIndex =
          z >= 0 ? Math.round(18 + z * 12) : Math.round(2 + (z + 1) * 10);

        el.style.transform = `perspective(1100px) translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(
          2
        )}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);

        // Quantized depth-of-field blur ONLY on back cards (<= 3px) for locked 60fps
        const rawBlur =
          z < 0.05 ? Math.min(3, Math.round((0.05 - z) * 3.2 * 2) / 2) : 0;
        if (prevBlurRef.current[i] !== rawBlur) {
          prevBlurRef.current[i] = rawBlur;
          el.style.filter = rawBlur > 0 ? `blur(${rawBlur}px)` : 'none';
        }
      }
    };

    const tick = (now) => {
      rafId = 0;
      const dt = Math.min((now - lastTs) / 1000, 0.045);
      lastTs = now;

      if (!document.hidden && isVisible) {
        const tiltLerp = 1 - Math.exp(-dt * 5.5);
        curTiltX += (targetTiltX - curTiltX) * tiltLerp;
        curTiltY += (targetTiltY - curTiltY) * tiltLerp;

        if (!dragging) {
          const targetBase = pausedRef.current
            ? 0
            : hoverSlowRef.current
              ? 0.03
              : 0.2;
          smoothBaseSpeed += (targetBase - smoothBaseSpeed) * Math.min(1, dt * 6);
          angle += (smoothBaseSpeed + velocity) * dt;
          velocity *= Math.pow(0.08, dt);
          if (Math.abs(velocity) < 0.002) velocity = 0;
        }
        layoutCards(now);
      }

      if (isVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible) {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    nudgeVelocityRef.current = (dir) => {
      velocity = Math.max(-2.8, Math.min(2.8, velocity + dir * 1.65));
      startLoop();
    };

    const onStagePointerMove = (e) => {
      if (prefersReduced) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetTiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetTiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onStagePointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    const onPointerDown = (e) => {
      if (e.target.closest('[data-orbit-control="true"]')) return;
      dragging = true;
      dragMoved = false;
      lastX = e.clientX;
      velocity = 0;
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      if (Math.abs(dx) > 2) dragMoved = true;
      const deltaAngle = dx * 0.0052;
      angle += deltaAngle;
      velocity = deltaAngle * 42;
      layoutCards(performance.now());
    };

    const onPointerUp = () => {
      dragging = false;
      window.setTimeout(() => {
        dragMoved = false;
      }, 40);
    };

    const onWheel = (e) => {
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      velocity = Math.max(-2.8, Math.min(2.8, velocity + delta * 0.0024));
    };

    const onClickCapture = (e) => {
      if (dragMoved) {
        e.stopPropagation();
        e.preventDefault();
      }
    };

    const onResize = () => layoutCards(performance.now());

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          layoutCards(performance.now());
          startLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(stage);

    const ro = new ResizeObserver(onResize);
    ro.observe(stage);

    layoutCards(performance.now());
    startLoop();

    stage.addEventListener('pointermove', onStagePointerMove, { passive: true });
    stage.addEventListener('pointerleave', onStagePointerLeave, { passive: true });
    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('wheel', onWheel, { passive: true });
    stage.addEventListener('click', onClickCapture, true);
    window.addEventListener('resize', onResize);

    return () => {
      nudgeVelocityRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      stage.removeEventListener('pointermove', onStagePointerMove);
      stage.removeEventListener('pointerleave', onStagePointerLeave);
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('click', onClickCapture, true);
      window.removeEventListener('resize', onResize);
    };
  }, [items]);

  const handleCardPointerMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--cx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--cy', `${e.clientY - rect.top}px`);
  };

  const HeadingTag = headingAs === 'h2' ? 'h2' : 'h1';

  return (
    <section
      ref={stageRef}
      className={`orbit-stage orbit-stage--${variant}`}
      aria-label={ariaLabel}
    >
      <div ref={ringRef} aria-hidden="true" className="orbit-guide-ring" />

      {topSlot && (
        <div className="orbit-top-slot" data-orbit-control="true">
          {topSlot}
        </div>
      )}

      <header className="orbit-center-header">
        {eyebrow && <span className="orbit-eyebrow">{eyebrow}</span>}
        <HeadingTag className="orbit-title">{heading}</HeadingTag>
        {description && <p className="orbit-subtitle">{description}</p>}
      </header>

      {items.map((item, idx) => (
        <button
          key={item.id}
          ref={(el) => {
            cardRefs.current[idx] = el;
          }}
          type="button"
          className="orbit-card"
          aria-label={`Inspect ${item.title}`}
          style={{
            '--orbit-wash-dark': item.theme?.washDark,
            '--orbit-wash-light': item.theme?.washLight,
          }}
          onPointerMove={handleCardPointerMove}
          onMouseEnter={() => {
            hoverSlowRef.current = true;
          }}
          onMouseLeave={() => {
            hoverSlowRef.current = false;
          }}
          onFocus={() => {
            hoverSlowRef.current = true;
          }}
          onBlur={() => {
            hoverSlowRef.current = false;
          }}
          onClick={() => onSelect?.(item)}
        >
          <div className="orbit-card-inner">{item.content}</div>
        </button>
      ))}

      <div className="orbit-controls glass-dock" data-orbit-control="true">
        <button
          type="button"
          className="orbit-ctrl-btn orbit-ctrl-icon"
          aria-label="Spin orbit left"
          onClick={() => nudgeVelocityRef.current?.(-1)}
        >
          ←
        </button>

        <button
          type="button"
          className="orbit-ctrl-btn"
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? 'Play orbit' : 'Pause'}
        </button>

        <button
          type="button"
          className="orbit-ctrl-btn orbit-ctrl-icon"
          aria-label="Spin orbit right"
          onClick={() => nudgeVelocityRef.current?.(1)}
        >
          →
        </button>

        {footerAction && (
          <>
            <span aria-hidden="true" className="orbit-ctrl-divider" />
            {footerAction}
          </>
        )}
      </div>
    </section>
  );
}

export default OrbitShowcase;
