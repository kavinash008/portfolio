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
  /** Optional subtle intensity multiplier (default 1.0) */
  variant?: 'hero' | 'showcase';
}

const MAX_RIPPLES_DESKTOP = 8;
const MAX_RIPPLES_MOBILE = 5;
const RIPPLE_LIFETIME = 2.6;

/**
 * Signature Luxury Silk & Interactive Water Ripple Surface
 * Lightweight, dependency-free WebGL shader with adaptive mobile resolution,
 * IntersectionObserver viewport gating, idle-sleep on touch devices, and
 * prefers-reduced-motion static fallback.
 */
export const SilkWaterSurface: React.FC<SilkWaterSurfaceProps> = ({ variant = 'hero' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const isMobile = isCoarsePointer || window.innerWidth < 768;
    const maxRipples = isMobile ? MAX_RIPPLES_MOBILE : MAX_RIPPLES_DESKTOP;

    const canvas = document.createElement('canvas');
    canvas.className = 'w-full h-full block pointer-events-none';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: isMobile ? 'low-power' : 'high-performance',
    });

    if (!gl) {
      // Static CSS .silk-fallback handles rendering cleanly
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

      // Smooth organic silk fold heightfield
      float silkField(vec2 p, float t) {
        float fold1 = sin(p.x * 2.4 + p.y * 1.1 + t * 0.22);
        float fold2 = cos(p.x * 1.3 - p.y * 2.7 - t * 0.16);
        float fold3 = sin((p.x + p.y) * 3.8 + fold1 * 0.85 + t * 0.12);
        return (fold1 * 0.45 + fold2 * 0.35 + fold3 * 0.20);
      }

      void main() {
        vec2 uv = v_uv;
        float t = u_time;

        // Calculate concentric water ripple displacement & surface slope
        vec2 totalDisp = vec2(0.0);
        float totalSlope = 0.0;

        for (int i = 0; i < 8; i++) {
          if (i >= u_ripple_count) break;
          float age = u_ripple_age[i];
          if (age <= 0.0 || age > ${RIPPLE_LIFETIME.toFixed(1)}) continue;

          vec2 diff = uv - u_ripple_pos[i];
          diff.x *= u_aspect;
          float dist = length(diff);
          if (dist > 1.25) continue;

          float waveFront = age * u_ripple_speed[i];
          float delta = dist - waveFront;

          // Primary + soft secondary concentric ring
          float ring1 = sin(delta * 36.0) * exp(-abs(delta) * 14.0);
          float ring2 = sin(delta * 22.0 - 0.8) * exp(-abs(delta + 0.06) * 10.0) * 0.45;
          float wave = ring1 + ring2;

          float energy = exp(-age * u_ripple_decay[i]) / (1.0 + dist * 4.5);
          float amp = wave * energy * u_ripple_intensity[i];

          vec2 dir = diff / max(dist, 0.0005);
          totalDisp += dir * amp;
          totalSlope += abs(amp);
        }

        // Refract silk coordinates slightly through water ripple
        vec2 refractedUv = uv - totalDisp * 0.9;
        vec2 silkCoord = refractedUv;
        silkCoord.x *= u_aspect * 0.85;

        // Compute silk surface normal via finite difference for satin sheen
        float eps = 0.015;
        float h0 = silkField(silkCoord, t);
        float hx = silkField(silkCoord + vec2(eps, 0.0), t);
        float hy = silkField(silkCoord + vec2(0.0, eps), t);
        vec3 normal = normalize(vec3((h0 - hx) * 2.2, (h0 - hy) * 2.2, 1.0));

        // Soft studio lighting direction
        vec3 lightDir = normalize(vec3(0.45, 0.6, 0.72));
        vec3 viewDir = vec3(0.0, 0.0, 1.0);
        vec3 halfVec = normalize(lightDir + viewDir);

        float diffuse = clamp(dot(normal, lightDir), 0.0, 1.0);
        float satinSheen = pow(max(dot(normal, halfVec), 0.0), 10.0);
        float crestHighlight = pow(max(dot(normal, halfVec), 0.0), 28.0);

        // Sapphire Luxury Palette
        vec3 colRoyalDeep = vec3(0.047, 0.094, 0.220);   // Deep Royal Blue shadow
        vec3 colRoyal     = vec3(0.067, 0.133, 0.314);   // #112250
        vec3 colSapphire  = vec3(0.235, 0.314, 0.439);   // #3C5070
        vec3 colQuicksand = vec3(0.878, 0.776, 0.561);   // #E0C68F

        vec3 baseColor = mix(colRoyalDeep, colRoyal, smoothstep(0.0, 0.85, diffuse));
        baseColor = mix(baseColor, colSapphire, satinSheen * 0.65);

        // Subtle champagne silk edge reflection
        float goldMask = crestHighlight * (0.22 + 0.12 * u_variant);
        baseColor = mix(baseColor, colQuicksand, clamp(goldMask, 0.0, 0.35));

        // Subtle water ripple specular glint
        if (totalSlope > 0.001) {
          float rippleGlint = smoothstep(0.002, 0.032, totalSlope);
          baseColor += mix(colSapphire, colQuicksand, 0.55) * rippleGlint * 0.28;
        }

        // Gentle vignette to keep edges grounded and text legible
        float vignette = smoothstep(1.25, 0.3, length(uv - 0.5));
        baseColor *= (0.78 + 0.22 * vignette);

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

    // Uniform locations
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uAspect = gl.getUniformLocation(program, 'u_aspect');
    const uVariant = gl.getUniformLocation(program, 'u_variant');
    const uRippleCount = gl.getUniformLocation(program, 'u_ripple_count');
    const uRipplePos = gl.getUniformLocation(program, 'u_ripple_pos');
    const uRippleAge = gl.getUniformLocation(program, 'u_ripple_age');
    const uRippleIntensity = gl.getUniformLocation(program, 'u_ripple_intensity');
    const uRippleSpeed = gl.getUniformLocation(program, 'u_ripple_speed');
    const uRippleDecay = gl.getUniformLocation(program, 'u_ripple_decay');

    // Typed uniform arrays (fixed size 8)
    const posArr = new Float32Array(16);
    const ageArr = new Float32Array(8);
    const intensityArr = new Float32Array(8);
    const speedArr = new Float32Array(8);
    const decayArr = new Float32Array(8);

    const ripples: Ripple[] = [];
    let isVisible = true;
    let rafId: number | null = null;
    let startTime = performance.now() / 1000;
    let lastSpawnTime = 0;
    let lastSpawnX = 0.5;
    let lastSpawnY = 0.5;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const scale = isMobile ? 0.6 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * scale));
      canvas.height = Math.max(1, Math.floor(rect.height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uAspect, rect.width / rect.height);
    };

    resize();
    gl.uniform1f(uVariant, variant === 'hero' ? 1.0 : 0.6);

    const drawFrame = (nowSec: number) => {
      // Prune expired ripples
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

    const tick = () => {
      rafId = null;
      if (!isVisible || document.hidden || prefersReducedMotion) return;

      const nowSec = performance.now() / 1000;
      drawFrame(nowSec);

      // On mobile, stop rAF completely once ripples settle to 0% idle GPU/CPU
      if (isMobile && ripples.length === 0) {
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

    // Draw initial frame immediately
    drawFrame(startTime);
    if (!isMobile && !prefersReducedMotion) {
      ensureRunning();
    }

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
        speed: 0.42,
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

      if (dist > 0.035 && now - lastSpawnTime > 0.08) {
        spawnRipple(e.clientX, e.clientY, 0.032);
        lastSpawnX = nx;
        lastSpawnY = ny;
        lastSpawnTime = now;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnRipple(e.clientX, e.clientY, 0.052);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        spawnRipple(e.touches[0].clientX, e.touches[0].clientY, 0.05);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const now = performance.now() / 1000;
        if (now - lastSpawnTime > 0.14) {
          spawnRipple(e.touches[0].clientX, e.touches[0].clientY, 0.035);
          lastSpawnTime = now;
        }
      }
    };

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible && !isMobile) {
        ensureRunning();
      }
    };

    // Viewport observer pauses rendering when scrolled off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && (!isMobile || ripples.length > 0)) {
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
