import React, { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  birth: number;
  intensity: number;
  speed: number;
  decay: number;
}

interface SilkWaterSurfaceProps {
  variant?: 'hero' | 'showcase';
}

const MAX_RIPPLES_DESKTOP = 8;
const MAX_RIPPLES_MOBILE = 5;
const RIPPLE_LIFETIME = 2.6;

/**
 * Midnight Blue Liquid Water & Silk Surface
 * Dependency-free WebGL shader with:
 * - Adaptive resolution & bounded ripple pool
 * - Zero idle GPU loop: pauses rAF automatically once all ripples settle
 * - IntersectionObserver viewport gating & document.hidden pause
 * - Passive touch/pointer listeners (never blocks scrolling or clicks)
 * - Static CSS .silk-fallback when WebGL is unavailable or reduced-motion is set
 */
export const SilkWaterSurface: React.FC<SilkWaterSurfaceProps> = ({ variant = 'hero' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const isLowConcurrency =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;
    const isMobile = isCoarsePointer || window.innerWidth < 768;
    const isReducedQuality = isMobile || isLowConcurrency;
    const maxRipples = isReducedQuality ? MAX_RIPPLES_MOBILE : MAX_RIPPLES_DESKTOP;

    const canvas = document.createElement('canvas');
    canvas.className = 'w-full h-full block pointer-events-none';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: isReducedQuality ? 'low-power' : 'high-performance',
    });

    if (!gl) {
      if (container.contains(canvas)) container.removeChild(canvas);
      return;
    }

    const vertexSrc = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fragmentSrc = `
      precision mediump float;
      varying vec2 v_uv;

      uniform float u_time;
      uniform float u_aspect;
      uniform float u_variant;
      uniform int u_ripple_count;
      uniform vec2 u_ripple_pos[8];
      uniform float u_ripple_age[8];
      uniform float u_ripple_intensity[8];
      uniform float u_ripple_speed[8];
      uniform float u_ripple_decay[8];

      // Silky fabric fold heightfield
      float silkField(vec2 p, float t) {
        float fold1 = sin(p.x * 2.3 + p.y * 1.15 + t * 0.18);
        float fold2 = cos(p.x * 1.25 - p.y * 2.5 - t * 0.14);
        float fold3 = sin((p.x + p.y) * 3.4 + fold1 * 0.8 + t * 0.10);
        return (fold1 * 0.46 + fold2 * 0.34 + fold3 * 0.20);
      }

      void main() {
        vec2 uv = v_uv;
        float t = u_time;

        vec2 totalDisp = vec2(0.0);
        float totalSlope = 0.0;

        for (int i = 0; i < 8; i++) {
          if (i >= u_ripple_count) break;
          float age = u_ripple_age[i];
          if (age <= 0.0 || age > ${RIPPLE_LIFETIME.toFixed(1)}) continue;

          vec2 diff = uv - u_ripple_pos[i];
          diff.x *= u_aspect;
          float dist = length(diff);
          if (dist > 1.2) continue;

          float waveFront = age * u_ripple_speed[i];
          float delta = dist - waveFront;

          // Concentric primary and soft trailing water waves
          float ring1 = sin(delta * 38.0) * exp(-abs(delta) * 14.5);
          float ring2 = sin(delta * 22.0 - 0.75) * exp(-abs(delta + 0.055) * 10.5) * 0.45;
          float wave = ring1 + ring2;

          float damping = exp(-age * u_ripple_decay[i]) / (1.0 + dist * 4.5);
          float amp = wave * damping * u_ripple_intensity[i];

          vec2 dir = diff / max(dist, 0.0005);
          totalDisp += dir * amp;
          totalSlope += abs(amp);
        }

        // Refract liquid surface coordinates
        vec2 refractedUv = uv - totalDisp * 0.95;
        vec2 silkCoord = refractedUv;
        silkCoord.x *= u_aspect * 0.85;

        // Surface normal for satin + water reflections
        float eps = 0.015;
        float h0 = silkField(silkCoord, t);
        float hx = silkField(silkCoord + vec2(eps, 0.0), t);
        float hy = silkField(silkCoord + vec2(0.0, eps), t);
        vec3 normal = normalize(vec3((h0 - hx) * 2.1 + totalDisp.x * 8.0, (h0 - hy) * 2.1 + totalDisp.y * 8.0, 1.0));

        vec3 lightDir = normalize(vec3(0.42, 0.58, 0.72));
        vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));

        float diffuse = clamp(dot(normal, lightDir), 0.0, 1.0);
        float satinSheen = pow(max(dot(normal, halfVec), 0.0), 11.0);
        float crestHighlight = pow(max(dot(normal, halfVec), 0.0), 30.0);

        // Midnight Blue Luxury Palette
        vec3 colMidnight  = vec3(0.031, 0.059, 0.125); // #080F20
        vec3 colRoyal     = vec3(0.063, 0.122, 0.275); // #101F46
        vec3 colSapphire  = vec3(0.141, 0.247, 0.459); // #243F75
        vec3 colSilver    = vec3(0.682, 0.733, 0.796); // #AEBBCB
        vec3 colChampagne = vec3(0.776, 0.631, 0.357); // #C6A15B

        vec3 baseColor = mix(colMidnight, colRoyal, smoothstep(0.05, 0.9, diffuse));
        baseColor = mix(baseColor, colSapphire, satinSheen * 0.62);

        // Soft silver-blue & subtle champagne silk reflections
        vec3 sheenTint = mix(colSilver, colChampagne, 0.35 + 0.15 * u_variant);
        baseColor = mix(baseColor, sheenTint, clamp(crestHighlight * 0.22, 0.0, 0.22));

        // Natural liquid reflection across expanding ripple crests
        if (totalSlope > 0.001) {
          float rippleGlint = smoothstep(0.002, 0.03, totalSlope);
          vec3 waterHighlight = mix(colSilver, colChampagne, 0.32);
          baseColor += waterHighlight * rippleGlint * 0.26;
        }

        // Calm edge vignette for legibility
        float vignette = smoothstep(1.3, 0.28, length(uv - 0.5));
        baseColor *= (0.72 + 0.28 * vignette);

        gl_FragColor = vec4(baseColor, 1.0);
      }
    `;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSrc);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uAspect = gl.getUniformLocation(program, 'u_aspect');
    const uVariant = gl.getUniformLocation(program, 'u_variant');
    const uRippleCount = gl.getUniformLocation(program, 'u_ripple_count');
    const uRipplePos = gl.getUniformLocation(program, 'u_ripple_pos');
    const uRippleAge = gl.getUniformLocation(program, 'u_ripple_age');
    const uRippleIntensity = gl.getUniformLocation(program, 'u_ripple_intensity');
    const uRippleSpeed = gl.getUniformLocation(program, 'u_ripple_speed');
    const uRippleDecay = gl.getUniformLocation(program, 'u_ripple_decay');

    // Pre-allocated typed arrays (zero per-frame allocations)
    const posArr = new Float32Array(16);
    const ageArr = new Float32Array(8);
    const intensityArr = new Float32Array(8);
    const speedArr = new Float32Array(8);
    const decayArr = new Float32Array(8);

    const ripples: Ripple[] = [];
    let isVisible = true;
    let rafId: number | null = null;
    const startTime = performance.now() / 1000;
    let lastSpawnTime = 0;
    let lastSpawnX = 0.5;
    let lastSpawnY = 0.5;

    const drawFrame = (nowSec: number) => {
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (nowSec - ripples[i].birth >= RIPPLE_LIFETIME) {
          ripples.splice(i, 1);
        }
      }

      const count = Math.min(ripples.length, maxRipples);
      for (let i = 0; i < count; i++) {
        const r = ripples[i];
        posArr[i * 2] = r.x;
        posArr[i * 2 + 1] = r.y;
        ageArr[i] = nowSec - r.birth;
        intensityArr[i] = r.intensity;
        speedArr[i] = r.speed;
        decayArr[i] = r.decay;
      }

      gl.uniform1f(uTime, prefersReducedMotion ? 0.0 : nowSec - startTime);
      gl.uniform1i(uRippleCount, count);
      gl.uniform2fv(uRipplePos, posArr);
      gl.uniform1fv(uRippleAge, ageArr);
      gl.uniform1fv(uRippleIntensity, intensityArr);
      gl.uniform1fv(uRippleSpeed, speedArr);
      gl.uniform1fv(uRippleDecay, decayArr);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const scale = isReducedQuality ? 0.55 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * scale));
      canvas.height = Math.max(1, Math.floor(rect.height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uAspect, rect.width / rect.height);
      drawFrame(performance.now() / 1000);
    };

    gl.uniform1f(uVariant, variant === 'hero' ? 1.0 : 0.6);
    resize();

    const tick = () => {
      rafId = null;
      if (!isVisible || document.hidden || prefersReducedMotion) return;

      const nowSec = performance.now() / 1000;
      drawFrame(nowSec);

      // Stop rendering completely once all ripples have settled (0% idle GPU loop)
      if (ripples.length === 0) {
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (prefersReducedMotion || !isVisible || document.hidden) return;
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const spawnRipple = (clientX: number, clientY: number, intensity = 0.045) => {
      if (prefersReducedMotion || !isVisible) return;
      const rect = container.getBoundingClientRect();
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        return;
      }

      const nx = (clientX - rect.left) / rect.width;
      const ny = 1.0 - (clientY - rect.top) / rect.height;

      if (ripples.length >= maxRipples) {
        ripples.shift();
      }
      ripples.push({
        x: nx,
        y: ny,
        birth: performance.now() / 1000,
        intensity,
        speed: 0.40,
        decay: 1.55,
      });

      ensureRunning();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;

      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const dx = nx - lastSpawnX;
      const dy = ny - lastSpawnY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const now = performance.now() / 1000;

      if (dist > 0.035 && now - lastSpawnTime > 0.09) {
        spawnRipple(e.clientX, e.clientY, 0.032);
        lastSpawnX = nx;
        lastSpawnY = ny;
        lastSpawnTime = now;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnRipple(e.clientX, e.clientY, 0.05);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        spawnRipple(e.touches[0].clientX, e.touches[0].clientY, 0.048);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const now = performance.now() / 1000;
        if (now - lastSpawnTime > 0.16) {
          spawnRipple(e.touches[0].clientX, e.touches[0].clientY, 0.032);
          lastSpawnTime = now;
        }
      }
    };

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible && ripples.length > 0) {
        ensureRunning();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && ripples.length > 0) {
          ensureRunning();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);

      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (container.contains(canvas)) {
        container.removeChild(canvas);
      }
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none silk-fallback"
    />
  );
};
