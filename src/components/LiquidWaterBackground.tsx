import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Ripple {
  x: number;
  y: number;
  birth: number;
  intensity: number;
  speed: number;
  decay: number;
  vx: number;
  vy: number;
}

const MAX_RIPPLES = 24;

export const LiquidWaterBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseStateRef = useRef({
    currentX: 0.5,
    currentY: 0.5,
    targetX: 0.5,
    targetY: 0.5,
    prevX: 0.5,
    prevY: 0.5,
    lastSpawnX: 0.5,
    lastSpawnY: 0.5,
    lastSpawnTime: 0,
    vx: 0,
    vy: 0,
    isHovering: false,
  });

  const ripplesRef = useRef<Ripple[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // WebGL Renderer setup
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.domElement.className = 'w-full h-full block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Uniform arrays
    const ripplePosArray = new Float32Array(MAX_RIPPLES * 2);
    const rippleTimeArray = new Float32Array(MAX_RIPPLES);
    const rippleIntensityArray = new Float32Array(MAX_RIPPLES);
    const rippleSpeedArray = new Float32Array(MAX_RIPPLES);
    const rippleDecayArray = new Float32Array(MAX_RIPPLES);
    const rippleVelocityArray = new Float32Array(MAX_RIPPLES * 2);

    // Custom GLSL Shader for Liquid Water & Spectral Refraction
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      precision highp float;
      varying vec2 vUv;

      uniform float u_time;
      uniform vec2 u_resolution;
      uniform float u_aspect;
      uniform int u_active_ripples;
      uniform vec2 u_ripple_pos[24];
      uniform float u_ripple_time[24];
      uniform float u_ripple_intensity[24];
      uniform float u_ripple_speed[24];
      uniform float u_ripple_decay[24];
      uniform vec2 u_ripple_velocity[24];

      // Procedural deep dark cinematic background
      vec3 getBaseEnvironment(vec2 uv, float t) {
        // Deep obsidian canvas #050505 to #0D0F14
        vec2 centered = uv - 0.5;
        centered.x *= u_aspect;

        float distFromCenter = length(centered);
        
        // Ambient soft atmospheric flow
        float slowWave1 = sin(uv.x * 2.8 + t * 0.12) * cos(uv.y * 3.2 + t * 0.08);
        float slowWave2 = cos(uv.x * 4.2 - t * 0.09) * sin(uv.y * 2.1 + t * 0.14);
        float ambientFlow = (slowWave1 + slowWave2) * 0.035;

        // Base color gradient: Deep slate obsidian with subtle cool violet undertones
        vec3 colDeep = vec3(0.02, 0.024, 0.032);
        vec3 colMid = vec3(0.038, 0.045, 0.065);
        vec3 colHighlight = vec3(0.055, 0.065, 0.095);

        vec3 bg = mix(colDeep, colMid, uv.y + ambientFlow);
        bg = mix(bg, colHighlight, smoothstep(1.2, 0.1, distFromCenter) * 0.35);

        // Subtle dark vignette at edges
        float vignette = smoothstep(1.3, 0.35, length(uv - 0.5));
        bg *= (0.65 + 0.35 * vignette);

        return bg;
      }

      void main() {
        vec2 uv = vUv;
        float t = u_time;

        vec2 totalNormal = vec2(0.0);
        float totalAmp = 0.0;

        // Iterate over active liquid ripples
        for (int i = 0; i < 24; i++) {
          if (i >= u_active_ripples) break;

          float elapsed = u_ripple_time[i];
          if (elapsed <= 0.0 || elapsed > 3.5) continue;

          vec2 rPos = u_ripple_pos[i];
          vec2 diff = uv - rPos;
          diff.x *= u_aspect;

          float dist = length(diff);
          if (dist > 1.8) continue;

          float speed = u_ripple_speed[i];
          float waveFront = elapsed * speed;
          float delta = dist - waveFront;

          // Multiple layered waves per disturbance (primary + inner + outer ripples)
          // Layer 1: sharp crest
          float w1 = sin(delta * 44.0) * exp(-abs(delta) * 16.0);
          // Layer 2: trailing softer ripple
          float w2 = sin(delta * 26.0 - 0.5) * exp(-abs(delta + 0.05) * 11.0) * 0.65;
          // Layer 3: secondary wide ripple
          float w3 = sin(delta * 14.0 - 1.1) * exp(-abs(delta + 0.12) * 7.5) * 0.38;

          float combinedWave = (w1 + w2 + w3);

          // Decay exponentially over time and distance
          float timeDecay = exp(-elapsed * u_ripple_decay[i]);
          float distAtten = 1.0 / (1.0 + dist * 3.8);

          // Fluid elongation based on cursor movement vector
          vec2 vel = u_ripple_velocity[i];
          float dirFactor = 1.0 + clamp(dot(normalize(diff + vec2(0.0001)), normalize(vel + vec2(0.0001))), -0.5, 0.8) * 0.4;

          float amp = combinedWave * timeDecay * distAtten * u_ripple_intensity[i] * dirFactor;

          // Accumulate surface slope normal
          vec2 norm = normalize(diff + vec2(0.00001)) * amp;
          totalNormal += norm;
          totalAmp += abs(amp);
        }

        // Chromatic Refraction / Optical Dispersion (RGB channel split)
        // Red, Green, Blue refract with slightly different indices
        float dispersion = 0.024;
        vec2 refractR = uv - totalNormal * (1.0 + dispersion);
        vec2 refractG = uv - totalNormal;
        vec2 refractB = uv - totalNormal * (1.0 - dispersion);

        // Sample procedural background at refracted coordinates
        float colR = getBaseEnvironment(refractR, t).r;
        float colG = getBaseEnvironment(refractG, t).g;
        float colB = getBaseEnvironment(refractB, t).b;
        vec3 finalColor = vec3(colR, colG, colB);

        // Subtle Spectral / Rainbow Refraction along wave crests
        // Fades completely when ripples decay
        if (totalAmp > 0.001) {
          float spectralPhase = length(totalNormal) * 32.0 - uv.x * 2.5;
          // Cosine spectral colors (red, orange, green, cyan, blue, violet)
          vec3 spectralColor = 0.5 + 0.5 * cos(6.28318 * (spectralPhase + vec3(0.0, 0.33, 0.67)));

          // Subtle iridescence intensity proportional to wave slope
          float iridescentFactor = smoothstep(0.003, 0.045, totalAmp) * 0.35;
          finalColor = mix(finalColor, finalColor + spectralColor * 0.32, iridescentFactor);
        }

        // Specular glint on liquid surface ridges
        // Simulates glass/water reflection from top-left ambient light
        vec3 lightDir = normalize(vec3(-0.4, 0.6, 0.7));
        vec3 surfNormal = normalize(vec3(totalNormal * 6.5, 1.0));
        float specular = pow(max(0.0, dot(reflect(vec3(0.0, 0.0, -1.0), surfNormal), lightDir)), 36.0);
        finalColor += vec3(0.45, 0.5, 0.65) * specular * smoothstep(0.002, 0.06, totalAmp) * 0.45;

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        u_time: { value: 0 },
        u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        u_aspect: { value: window.innerWidth / window.innerHeight },
        u_active_ripples: { value: 0 },
        u_ripple_pos: { value: ripplePosArray },
        u_ripple_time: { value: rippleTimeArray },
        u_ripple_intensity: { value: rippleIntensityArray },
        u_ripple_speed: { value: rippleSpeedArray },
        u_ripple_decay: { value: rippleDecayArray },
        u_ripple_velocity: { value: rippleVelocityArray },
      },
      depthWrite: false,
      depthTest: false,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    // Spawn new water ripple
    const spawnRipple = (
      x: number,
      y: number,
      vx = 0,
      vy = 0,
      intensity = 0.05,
      speed = 0.42,
      decay = 1.3
    ) => {
      const now = performance.now() / 1000;
      const newRipple: Ripple = {
        x,
        y: 1.0 - y, // Invert Y for GLSL UV coordinates
        birth: now,
        intensity: Math.min(intensity, 0.09),
        speed,
        decay,
        vx,
        vy,
      };

      if (ripplesRef.current.length >= MAX_RIPPLES) {
        ripplesRef.current.shift();
      }
      ripplesRef.current.push(newRipple);
    };

    // Initial gentle greeting ripple when loading
    setTimeout(() => {
      spawnRipple(0.5, 0.5, 0, 0, 0.06, 0.35, 1.1);
    }, 400);

    // Pointer move handler with physics
    const handlePointerMove = (clientX: number, clientY: number) => {
      const state = mouseStateRef.current;
      state.isHovering = true;
      state.targetX = clientX / window.innerWidth;
      state.targetY = clientY / window.innerHeight;

      // Distance from last spawn
      const dx = state.targetX - state.lastSpawnX;
      const dy = state.targetY - state.lastSpawnY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const now = performance.now() / 1000;
      const timeDelta = now - state.lastSpawnTime;

      // Spawn ripple if cursor moved enough distance or time passed
      if (dist > 0.015 || (timeDelta > 0.12 && dist > 0.005)) {
        // Calculate velocity
        const vx = (state.targetX - state.prevX) / Math.max(timeDelta, 0.016);
        const vy = (state.targetY - state.prevY) / Math.max(timeDelta, 0.016);
        const speed = Math.sqrt(vx * vx + vy * vy);

        // Fluid disturbance parameters
        const waveIntensity = Math.min(0.035 + speed * 0.015, 0.08);
        const waveSpeed = Math.min(0.38 + speed * 0.08, 0.6);
        const waveDecay = 1.25 + Math.min(speed * 0.15, 0.8);

        spawnRipple(state.targetX, state.targetY, vx * 0.1, vy * 0.1, waveIntensity, waveSpeed, waveDecay);

        state.lastSpawnX = state.targetX;
        state.lastSpawnY = state.targetY;
        state.lastSpawnTime = now;
      }

      state.prevX = state.targetX;
      state.prevY = state.targetY;
    };

    const onMouseMove = (e: MouseEvent) => {
      handlePointerMove(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const x = e.touches[0].clientX / window.innerWidth;
        const y = e.touches[0].clientY / window.innerHeight;
        spawnRipple(x, y, 0, 0, 0.065, 0.42, 1.2);
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    // Window resize
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      material.uniforms.u_resolution.value.set(w, h);
      material.uniforms.u_aspect.value = w / h;
    };
    window.addEventListener('resize', handleResize);

    // Animation render loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      // If document hidden or reduced motion, pause expensive rendering
      if (document.hidden) return;

      const elapsedTotal = clock.getElapsedTime();
      const now = performance.now() / 1000;

      // Update uniforms for active ripples
      const ripples = ripplesRef.current;
      const activeCount = Math.min(ripples.length, MAX_RIPPLES);

      // Clean up dead ripples
      let writeIdx = 0;
      for (let i = 0; i < ripples.length; i++) {
        const r = ripples[i];
        const age = now - r.birth;
        if (age < 3.2) {
          ripplePosArray[writeIdx * 2] = r.x;
          ripplePosArray[writeIdx * 2 + 1] = r.y;
          rippleTimeArray[writeIdx] = age;
          rippleIntensityArray[writeIdx] = prefersReducedMotion ? r.intensity * 0.3 : r.intensity;
          rippleSpeedArray[writeIdx] = r.speed;
          rippleDecayArray[writeIdx] = r.decay;
          rippleVelocityArray[writeIdx * 2] = r.vx;
          rippleVelocityArray[writeIdx * 2 + 1] = r.vy;
          writeIdx++;
        }
      }

      material.uniforms.u_time.value = elapsedTotal;
      material.uniforms.u_active_ripples.value = writeIdx;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('resize', handleResize);

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#050505]"
    />
  );
};
