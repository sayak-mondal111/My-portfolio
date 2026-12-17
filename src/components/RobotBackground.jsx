import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function RobotBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 2.8, 7.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    // Live 3D Particle Wave Grid
    const cols = width < 768 ? 32 : 52;
    const rows = width < 768 ? 24 : 36;
    const count = cols * rows;
    const spacing = 0.34;

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const indigo = new THREE.Color(0x6366f1);
    const cyan = new THREE.Color(0x06b6d4);
    const violet = new THREE.Color(0xa78bfa);

    let i = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - cols / 2) * spacing;
        const z = (iz - rows / 2) * spacing;
        positions[i * 3] = x;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = z;

        const mixRatio = ix / cols;
        const c = mixRatio < 0.5
          ? indigo.clone().lerp(violet, mixRatio * 2)
          : violet.clone().lerp(cyan, (mixRatio - 0.5) * 2);

        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
        i++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const wavePoints = new THREE.Points(geometry, material);
    scene.add(wavePoints);

    // Mouse & Click Ripple
    const mouse = { x: 0, y: 0 };
    let ripple = 0;

    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onClick = () => {
      ripple = 1.2;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      const t = clock.getElapsedTime();
      ripple *= 0.94;

      const posAttr = geometry.attributes.position;
      let idx = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const x = posAttr.getX(idx);
          const z = posAttr.getZ(idx);

          const wave1 = Math.sin(x * 0.65 + t * 1.4) * 0.35;
          const wave2 = Math.cos(z * 0.75 + t * 1.1) * 0.35;
          const clickWave = Math.sin(Math.hypot(x, z) * 1.8 - t * 6) * ripple * 0.35;

          posAttr.setY(idx, wave1 + wave2 + clickWave);
          idx++;
        }
      }
      posAttr.needsUpdate = true;

      // Subtle camera parallax with mouse
      camera.position.x += (mouse.x * 1.1 - camera.position.x) * 0.04;
      camera.position.y += (2.8 + mouse.y * 0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
}
