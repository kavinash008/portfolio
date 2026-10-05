import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface InteractiveBackgroundProps {
  mousePosRef: React.MutableRefObject<{ x: number; y: number; targetX: number; targetY: number }>;
}

export const InteractiveBackground: React.FC<InteractiveBackgroundProps> = ({ mousePosRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    const container = containerRef.current;
    if (!container) return;

    // Handle soft cursor glow element
    const updateGlow = () => {
      if (glowRef.current) {
        const { x, y } = mousePosRef.current;
        // Convert normalized -1..1 to screen percentage
        const screenX = ((x + 1) / 2) * 100;
        const screenY = ((-y + 1) / 2) * 100;
        glowRef.current.style.transform = `translate3d(${screenX}vw, ${screenY}vh, 0) translate(-50%, -50%)`;
      }
    };

    if (prefersReducedMotion || isMobile) {
      // For mobile or reduced motion: light ambient glow only
      let rafId: number;
      const animateMinimal = () => {
        const state = mousePosRef.current;
        state.x += (state.targetX - state.x) * 0.05;
        state.y += (state.targetY - state.y) * 0.05;
        updateGlow();
        rafId = requestAnimationFrame(animateMinimal);
      };
      rafId = requestAnimationFrame(animateMinimal);
      return () => cancelAnimationFrame(rafId);
    }

    // Initialize Three.js scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090a0f, 0.025);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 30);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    container.appendChild(renderer.domElement);

    // 1. Interactive Deforming Wireframe Grid / Abstract Terrain
    const gridGeometry = new THREE.PlaneGeometry(65, 45, 48, 36);
    const posAttr = gridGeometry.attributes.position;
    const initialZ = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      initialZ[i] = posAttr.getZ(i);
    }

    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x222a42,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
    gridMesh.position.set(0, -6, -2);
    gridMesh.rotation.x = -Math.PI / 3.2;
    scene.add(gridMesh);

    // 2. Interactive Constellation Particles
    const particleCount = 140;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleOriginalPositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const px = (Math.random() - 0.5) * 55;
      const py = (Math.random() - 0.5) * 40;
      const pz = (Math.random() - 0.5) * 20;
      particlePositions[i] = px;
      particlePositions[i + 1] = py;
      particlePositions[i + 2] = pz;
      particleOriginalPositions[i] = px;
      particleOriginalPositions[i + 1] = py;
      particleOriginalPositions[i + 2] = pz;
    }
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Canvas particle texture for smooth round dots
    const makeDotTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, 'rgba(129, 140, 248, 1)');
        gradient.addColorStop(0.3, 'rgba(99, 102, 241, 0.6)');
        gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 32, 32);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.9,
      map: makeDotTexture(),
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop with spring physics & vertex deformation
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Lerp mouse positions smoothly
      const state = mousePosRef.current;
      state.x += (state.targetX - state.x) * 0.055;
      state.y += (state.targetY - state.y) * 0.055;

      updateGlow();

      // Parallax camera tilt reacting to mouse position
      camera.position.x = state.x * 2.8;
      camera.position.y = state.y * 1.8;
      camera.lookAt(0, -1, 0);

      // Abstract Terrain Vertex Deformation based on mouse pointer
      const planePos = gridGeometry.attributes.position;
      const mouseRayX = state.x * 22;
      const mouseRayY = state.y * 14;

      for (let i = 0; i < planePos.count; i++) {
        const vx = planePos.getX(i);
        const vy = planePos.getY(i);
        const distSq = (vx - mouseRayX) * (vx - mouseRayX) + (vy - mouseRayY) * (vy - mouseRayY);
        const dist = Math.sqrt(distSq);

        // Wave motion + cursor indentation
        const wave = Math.sin(vx * 0.2 + elapsedTime * 0.8) * Math.cos(vy * 0.2 + elapsedTime * 0.8) * 0.6;
        const cursorPull = dist < 12 ? Math.cos((dist / 12) * Math.PI) * 1.8 : 0;

        planePos.setZ(i, initialZ[i] + wave + cursorPull);
      }
      planePos.needsUpdate = true;

      // Subtle particle float and repulsion
      const pPositions = particleGeometry.attributes.position;
      for (let i = 0; i < particleCount * 3; i += 3) {
        const ox = particleOriginalPositions[i];
        const oy = particleOriginalPositions[i + 1];
        const oz = particleOriginalPositions[i + 2];

        // Hover repulsion from cursor
        const dx = ox - state.x * 20;
        const dy = oy - state.y * 15;
        const pDist = Math.sqrt(dx * dx + dy * dy);
        const factor = pDist < 8 ? (1 - pDist / 8) * 1.5 : 0;

        pPositions.setXYZ(
          i / 3,
          ox + Math.sin(elapsedTime * 0.5 + ox) * 0.4 + (dx / (pDist || 1)) * factor,
          oy + Math.cos(elapsedTime * 0.5 + oy) * 0.4 + (dy / (pDist || 1)) * factor,
          oz + Math.sin(elapsedTime * 0.3 + oz) * 0.5
        );
      }
      pPositions.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      gridGeometry.dispose();
      gridMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, [mousePosRef]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Three.js canvas container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full opacity-70" />

      {/* Subtle dynamic electric blue/violet light following cursor */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 w-[550px] h-[550px] rounded-full blur-[140px] pointer-events-none will-change-transform opacity-30 transition-opacity duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.45) 0%, rgba(139, 92, 246, 0.2) 40%, transparent 70%)',
        }}
      />

      {/* Atmospheric dark gradient overlays to keep high contrast for text */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#090A0F]/60 to-[#090A0F] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#090A0F] to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#090A0F]/90 to-transparent pointer-events-none" />
    </div>
  );
};
