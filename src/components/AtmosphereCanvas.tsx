import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createSoftBokehTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.28, 'rgba(255, 255, 255, 0.55)');
    gradient.addColorStop(0.65, 'rgba(255, 255, 255, 0.12)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Lightweight Three.js atmospheric depth canvas rendering subtle
 * cyan, navy-ice, and magenta light motes with smooth cursor drift.
 */
export function AtmosphereCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 40);
    camera.position.z = 8;

    const particleCount = width < 768 ? 42 : 85;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 2);

    const cyan = new THREE.Color('#22d3ee');
    const ice = new THREE.Color('#bae6fd');
    const magenta = new THREE.Color('#fb3780');

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 16;
      const y = (Math.random() - 0.5) * 9.5;
      const z = (Math.random() - 0.5) * 7 - 1;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      velocities[i * 2] = (Math.random() - 0.5) * 0.0022;
      velocities[i * 2 + 1] = (Math.random() - 0.5) * 0.0018 + 0.0006;

      // Match studio lighting: cyan bias left, magenta bias right, ice center
      const colorChoice =
        x < -1.5
          ? cyan.clone().lerp(ice, Math.random() * 0.5)
          : x > 1.5
            ? magenta.clone().lerp(ice, Math.random() * 0.55)
            : ice.clone().lerp(cyan, Math.random() * 0.4);

      colors[i3] = colorChoice.r;
      colors[i3 + 1] = colorChoice.g;
      colors[i3 + 2] = colorChoice.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const bokehTexture = createSoftBokehTexture();
    const material = new THREE.PointsMaterial({
      size: width < 768 ? 0.09 : 0.11,
      map: bokehTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.targetX = nx * 0.35;
      pointer.targetY = ny * 0.22;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        geometry.dispose();
        material.dispose();
        bokehTexture.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    let animationFrameId = 0;
    const animate = () => {
      animationFrameId = window.requestAnimationFrame(animate);

      pointer.currentX += (pointer.targetX - pointer.currentX) * 0.04;
      pointer.currentY += (pointer.targetY - pointer.currentY) * 0.04;

      camera.position.x = pointer.currentX;
      camera.position.y = pointer.currentY;
      camera.lookAt(0, 0, 0);

      const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        arr[i3] += velocities[i * 2];
        arr[i3 + 1] += velocities[i * 2 + 1];

        if (arr[i3] > 8.5) arr[i3] = -8.5;
        if (arr[i3] < -8.5) arr[i3] = 8.5;
        if (arr[i3 + 1] > 5.2) arr[i3 + 1] = -5.2;
        if (arr[i3 + 1] < -5.2) arr[i3 + 1] = 5.2;
      }

      posAttr.needsUpdate = true;
      points.rotation.z += 0.00025;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      bokehTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] opacity-25"
    />
  );
}
