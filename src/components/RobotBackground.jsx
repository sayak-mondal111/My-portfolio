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
    scene.fog = new THREE.FogExp2(0x080b16, 0.06);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);

    const violetLight = new THREE.PointLight(0x725cff, 10, 25);
    violetLight.position.set(-5, 4, 6);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x20d9e8, 10, 25);
    cyanLight.position.set(5, -4, 6);
    scene.add(cyanLight);

    // Floating 3D Geometric Monoliths
    const count = width < 768 ? 16 : 28;
    const shapes = [];
    const geometries = [
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.BoxGeometry(0.65, 0.65, 0.65),
      new THREE.TetrahedronGeometry(0.55, 0),
    ];

    const solidMat = new THREE.MeshStandardMaterial({
      color: 0x121a2b,
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0.55,
    });

    const edgeMatViolet = new THREE.LineBasicMaterial({
      color: 0x725cff,
      transparent: true,
      opacity: 0.4,
    });
    const edgeMatCyan = new THREE.LineBasicMaterial({
      color: 0x20d9e8,
      transparent: true,
      opacity: 0.35,
    });

    for (let i = 0; i < count; i++) {
      const geo = geometries[i % geometries.length];
      const group = new THREE.Group();

      const mesh = new THREE.Mesh(geo, solidMat);
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        i % 2 === 0 ? edgeMatViolet : edgeMatCyan
      );
      group.add(mesh);
      group.add(edges);

      group.position.set(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 8 - 2
      );

      const scale = Math.random() * 0.8 + 0.45;
      group.scale.set(scale, scale, scale);

      group.userData = {
        rx: (Math.random() - 0.5) * 0.008,
        ry: (Math.random() - 0.5) * 0.01,
        vy: Math.random() * 0.008 + 0.004,
      };

      scene.add(group);
      shapes.push(group);
    }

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

    let animationFrameId;
    const animate = () => {
      for (const s of shapes) {
        s.rotation.x += s.userData.rx;
        s.rotation.y += s.userData.ry;
        s.position.y += s.userData.vy;
        if (s.position.y > 6.5) {
          s.position.y = -6.5;
        }
      }

      camera.position.x += (mouse.x * 1.1 - camera.position.x) * 0.035;
      camera.position.y += (mouse.y * 0.7 - camera.position.y) * 0.035;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      geometries.forEach((g) => g.dispose());
      solidMat.dispose();
      edgeMatViolet.dispose();
      edgeMatCyan.dispose();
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
