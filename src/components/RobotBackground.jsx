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
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    // Studio Rim & Key Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);

    const violetLight = new THREE.PointLight(0x725cff, 18, 25);
    violetLight.position.set(-4, 3, 4);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x20d9e8, 16, 25);
    cyanLight.position.set(4, -3, 4);
    scene.add(cyanLight);

    const topLight = new THREE.DirectionalLight(0xf5f7ff, 1.2);
    topLight.position.set(0, 5, 5);
    scene.add(topLight);

    // Glossy Iridescent 3D TorusKnot
    const geometry = new THREE.TorusKnotGeometry(1.35, 0.38, 180, 32);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x121a2b,
      metalness: 0.75,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      iridescence: 0.85,
      iridescenceIOR: 1.3,
    });

    const knot = new THREE.Mesh(geometry, material);
    knot.position.set(0, 0, -1);
    scene.add(knot);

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

      knot.rotation.x = t * 0.18 + mouse.y * 0.35;
      knot.rotation.y = t * 0.24 + mouse.x * 0.45;
      knot.position.y = Math.sin(t * 0.8) * 0.15;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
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
      className="pointer-events-none fixed inset-0 z-0 opacity-45"
    />
  );
}
