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
    scene.fog = new THREE.FogExp2(0x080b16, 0.085);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 7.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    // Sleek 3D Wireframe Terrain Mesh
    const planeGeo = new THREE.PlaneGeometry(24, 16, 48, 32);
    planeGeo.rotateX(-Math.PI / 2.25);

    const planeMat = new THREE.MeshBasicMaterial({
      color: 0x725cff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    const terrain = new THREE.Mesh(planeGeo, planeMat);
    terrain.position.set(0, -1.2, -1.5);
    scene.add(terrain);

    // Subtle Secondary Cyan Accent Mesh
    const accentGeo = new THREE.PlaneGeometry(24, 16, 24, 16);
    accentGeo.rotateX(-Math.PI / 2.25);

    const accentMat = new THREE.MeshBasicMaterial({
      color: 0x20d9e8,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });

    const accentTerrain = new THREE.Mesh(accentGeo, accentMat);
    accentTerrain.position.set(0, -1.25, -1.5);
    scene.add(accentTerrain);

    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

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

      const pos = planeGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const y =
          Math.sin(x * 0.45 + t * 0.8) * 0.35 +
          Math.cos(z * 0.45 + t * 0.65) * 0.35;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;

      const accentPos = accentGeo.attributes.position;
      for (let i = 0; i < accentPos.count; i++) {
        const x = accentPos.getX(i);
        const z = accentPos.getZ(i);
        const y =
          Math.cos(x * 0.4 + t * 0.7) * 0.3 +
          Math.sin(z * 0.4 + t * 0.55) * 0.3;
        accentPos.setY(i, y);
      }
      accentPos.needsUpdate = true;

      camera.position.x += (mouse.x * 0.9 - camera.position.x) * 0.035;
      camera.position.y += (2.2 + mouse.y * 0.35 - camera.position.y) * 0.035;
      camera.lookAt(0, -0.3, -1);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      planeGeo.dispose();
      planeMat.dispose();
      accentGeo.dispose();
      accentMat.dispose();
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
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
