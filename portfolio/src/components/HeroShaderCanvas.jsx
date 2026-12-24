import React, { useEffect, useRef, useState } from 'react';

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

// Lightweight 60fps monochrome graphite/obsidian silk (dark) and warm alabaster linen (light).
const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uThemeMix; // 0.0 = dark, 1.0 = light

vec3 hash33(vec3 p) {
  vec3 q = vec3(
    dot(p, vec3(127.1, 311.7, 74.7)),
    dot(p, vec3(269.5, 183.3, 246.1)),
    dot(p, vec3(113.5, 271.9, 124.6))
  );
  return fract(sin(q) * 43758.5453) * 2.0 - 1.0;
}

vec3 smootherCurve(vec3 t) {
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float gradDot(vec3 cell, vec3 offset, vec3 local) {
  return dot(hash33(cell + offset), local - offset);
}

float perlin3(vec3 p) {
  vec3 cell = floor(p);
  vec3 local = fract(p);
  vec3 w = smootherCurve(local);

  float n000 = gradDot(cell, vec3(0.0, 0.0, 0.0), local);
  float n100 = gradDot(cell, vec3(1.0, 0.0, 0.0), local);
  float n010 = gradDot(cell, vec3(0.0, 1.0, 0.0), local);
  float n110 = gradDot(cell, vec3(1.0, 1.0, 0.0), local);
  float n001 = gradDot(cell, vec3(0.0, 0.0, 1.0), local);
  float n101 = gradDot(cell, vec3(1.0, 0.0, 1.0), local);
  float n011 = gradDot(cell, vec3(0.0, 1.0, 1.0), local);
  float n111 = gradDot(cell, vec3(1.0, 1.0, 1.0), local);

  float nx00 = mix(n000, n100, w.x);
  float nx10 = mix(n010, n110, w.x);
  float nx01 = mix(n001, n101, w.x);
  float nx11 = mix(n011, n111, w.x);
  float nxy0 = mix(nx00, nx10, w.y);
  float nxy1 = mix(nx01, nx11, w.y);

  return mix(nxy0, nxy1, w.z) * 1.1547;
}

vec3 rotateOctave(vec3 p) {
  return vec3(
     0.00 * p.x + 0.80 * p.y + 0.60 * p.z,
    -0.80 * p.x + 0.36 * p.y - 0.48 * p.z,
    -0.60 * p.x - 0.48 * p.y + 0.64 * p.z
  );
}

float fbm(vec3 p) {
  vec3 q = p;
  float total = 0.0;
  float amplitude = 1.0;
  float weight = 0.0;

  for (int i = 0; i < 3; i++) {
    total += perlin3(q) * amplitude;
    weight += amplitude;
    q = rotateOctave(q) * 2.02 + vec3(3.7, 1.9, 6.3);
    amplitude *= 0.48;
  }

  return total / max(weight, 0.0001);
}

vec3 warpVector(vec3 p) {
  return vec3(
    perlin3(p),
    perlin3(p + vec3(5.2, 1.3, 2.8)),
    perlin3(p + vec3(1.7, 9.2, 4.4))
  );
}

vec3 srgbToLinear(vec3 c) {
  vec3 v = max(c, vec3(0.0));
  vec3 cutoff = step(vec3(0.04045), v);
  vec3 low = v / 12.92;
  vec3 high = pow((v + 0.055) / 1.055, vec3(2.4));
  return mix(low, high, cutoff);
}

vec3 linearToSrgb(vec3 c) {
  vec3 v = max(c, vec3(0.0));
  vec3 cutoff = step(vec3(0.0031308), v);
  vec3 low = v * 12.92;
  vec3 high = 1.055 * pow(v, vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, cutoff);
}

vec3 linearToOklab(vec3 c) {
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;

  float lc = pow(max(l, 0.0), 1.0 / 3.0);
  float mc = pow(max(m, 0.0), 1.0 / 3.0);
  float sc = pow(max(s, 0.0), 1.0 / 3.0);

  return vec3(
    0.2104542553 * lc + 0.7936177850 * mc - 0.0040720468 * sc,
    1.9779984951 * lc - 2.4285922050 * mc + 0.4505937099 * sc,
    0.0259040371 * lc + 0.7827717662 * mc - 0.8086757660 * sc
  );
}

vec3 oklabToLinear(vec3 c) {
  float lc = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float mc = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float sc = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;

  float l = lc * lc * lc;
  float m = mc * mc * mc;
  float s = sc * sc * sc;

  return vec3(
     4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 mixOklab(vec3 a, vec3 b, float t) {
  float s = t * t * (3.0 - 2.0 * t);
  vec3 labA = linearToOklab(srgbToLinear(a));
  vec3 labB = linearToOklab(srgbToLinear(b));
  return linearToSrgb(oklabToLinear(mix(labA, labB, s)));
}

float heightAt(vec2 uv, float morphTime) {
  vec3 primaryDrift = normalize(vec3(0.73, -0.41, 0.55)) * morphTime * 0.09;
  vec3 curve = vec3(
    sin(morphTime * 0.065),
    sin(morphTime * 0.041 + 1.73),
    cos(morphTime * 0.027 + 4.11)
  ) * 0.16;

  vec3 p = vec3(uv * 1.45, 0.35) + vec3(1.7, 3.1, 5.3) + primaryDrift + curve;
  vec3 warpMotion = normalize(vec3(-0.46, 0.38, 0.80)) * morphTime * 0.11;
  vec3 warp = warpVector(p * 0.52 + warpMotion * 0.42 + vec3(0.7, -1.1, 0.4)) * 0.34;
  return fbm(p + warp);
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 centered = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 pointerOffset = (uPointer - 0.5) * 0.24;
  vec2 uv = centered - pointerOffset;

  float morphTime = uTime * 0.95;
  float field = heightAt(uv, morphTime);

  float eps = 0.018;
  float hx = heightAt(uv + vec2(eps, 0.0), morphTime);
  float hy = heightAt(uv + vec2(0.0, eps), morphTime);
  vec3 normal = normalize(vec3((field - hx) * 2.8, (field - hy) * 2.8, 1.0));
  vec3 keyDir = normalize(vec3(-0.35 + pointerOffset.x, 0.65 + pointerOffset.y, 0.72));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfDir = normalize(keyDir + viewDir);
  float facing = max(dot(normal, viewDir), 0.0);
  float fresnel = pow(1.0 - facing, 2.8);
  float keyLight = max(dot(normal, keyDir), 0.0);
  float satinSpec = pow(max(dot(normal, halfDir), 0.0), 28.0) * 0.22;

  float t = clamp((field * 0.5 + 0.5 - 0.5) * 2.2 + 0.5, 0.0, 1.0);

  // Dark Mode: True Matte Carbon -> Smoked Graphite -> Warm Espresso Stone -> Soft Pewter Silk
  vec3 d0 = vec3(0.039, 0.039, 0.039);
  vec3 d1 = vec3(0.078, 0.076, 0.073);
  vec3 d2 = vec3(0.138, 0.128, 0.118);
  vec3 d3 = vec3(0.225, 0.205, 0.184);

  vec3 darkBase = t < 0.45
    ? mixOklab(d0, d1, t / 0.45)
    : (t < 0.80
      ? mixOklab(d1, d2, (t - 0.45) / 0.35)
      : mixOklab(d2, d3, (t - 0.80) / 0.20));
  vec3 darkLit = darkBase * (0.76 + keyLight * 0.34)
    + vec3(0.94, 0.91, 0.86) * (satinSpec * 0.38 + fresnel * 0.07);

  // Light Mode: Warm Editorial Paper -> Soft Sand -> Warm Mineral Taupe -> Alabaster Highlight
  vec3 l0 = vec3(0.949, 0.937, 0.910);
  vec3 l1 = vec3(0.914, 0.896, 0.862);
  vec3 l2 = vec3(0.865, 0.842, 0.804);
  vec3 l3 = vec3(0.968, 0.960, 0.942);

  vec3 lightBase = t < 0.45
    ? mixOklab(l0, l1, t / 0.45)
    : (t < 0.80
      ? mixOklab(l1, l2, (t - 0.45) / 0.35)
      : mixOklab(l2, l3, (t - 0.80) / 0.20));
  vec3 lightLit = lightBase * (0.95 + keyLight * 0.07) + vec3(1.0) * (satinSpec * 0.32 + fresnel * 0.08);

  vec3 color = mix(darkLit, lightLit, uThemeMix);

  float grain = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.012;

  float radial = length((vUv - vec2(0.70, 0.50)) * vec2(0.95, 1.15));
  float mask = (1.0 - smoothstep(0.10, 1.12, radial)) * smoothstep(0.0, 0.26, vUv.y);
  vec3 bg = mix(vec3(0.039, 0.039, 0.039), vec3(0.949, 0.937, 0.910), uThemeMix);
  vec3 outColor = mix(bg, color, mask * 0.92) + grain;

  gl_FragColor = vec4(outColor, 1.0);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const HeroShaderCanvas = ({ paused = false }) => {
  const canvasRef = useRef(null);
  const pausedRef = useRef(paused);
  const resumeLoopRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused && resumeLoopRef.current) {
      resumeLoopRef.current();
    }
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'aPosition');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uPointer = gl.getUniformLocation(program, 'uPointer');
    const uThemeMix = gl.getUniformLocation(program, 'uThemeMix');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let isVisible = true;
    let lastNow = performance.now();
    let elapsed = 0;
    let targetPtrX = 0.55;
    let targetPtrY = 0.5;
    let curPtrX = 0.55;
    let curPtrY = 0.5;
    let targetTheme = document.documentElement.classList.contains('light') ? 1 : 0;
    let curTheme = targetTheme;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const drawFrame = () => {
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uPointer, curPtrX, curPtrY);
      gl.uniform1f(uThemeMix, curTheme);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now) => {
      rafId = 0;
      const dt = Math.min((now - lastNow) * 0.001, 0.05);
      lastNow = now;

      const lerpFactor = 1 - Math.exp(-dt * 4.5);
      curPtrX += (targetPtrX - curPtrX) * lerpFactor;
      curPtrY += (targetPtrY - curPtrY) * lerpFactor;
      curTheme += (targetTheme - curTheme) * (1 - Math.exp(-dt * 7));

      if (!pausedRef.current && !prefersReduced) {
        elapsed += dt;
      }

      drawFrame();

      const stillSettling = Math.abs(targetTheme - curTheme) > 0.002;
      if (isVisible && !document.hidden && ((!pausedRef.current && !prefersReduced) || stillSettling)) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    resumeLoopRef.current = startLoop;

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPtrX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetPtrY = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
      if (prefersReduced || pausedRef.current) {
        drawFrame();
      }
    };

    const onThemeChange = (e) => {
      const detail = e.detail;
      const nextTheme = typeof detail === 'string' ? detail : detail?.theme;
      const immediate = typeof detail === 'object' && detail?.immediate;
      targetTheme = nextTheme === 'light' ? 1 : 0;
      if (immediate) {
        curTheme = targetTheme;
        drawFrame();
      } else {
        startLoop();
      }
    };

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const ro = new ResizeObserver(() => {
      resize();
      drawFrame();
    });
    ro.observe(canvas);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('portfolio-theme-change', onThemeChange);
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    drawFrame();
    if (!prefersReduced && !pausedRef.current) {
      startLoop();
    }

    return () => {
      resumeLoopRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('portfolio-theme-change', onThemeChange);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteBuffer(quad);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 70% 48%, rgba(220, 205, 185, 0.1), transparent 58%)',
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none block"
    />
  );
};

export default HeroShaderCanvas;
