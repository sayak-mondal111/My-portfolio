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
    camera.position.set(0, 0, 6.8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    // Studio Rim & Key Lighting (shifts color intensity with scroll)
    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);

    const violetLight = new THREE.PointLight(0x725cff, 18, 28);
    violetLight.position.set(-4, 3, 4);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x20d9e8, 16, 28);
    cyanLight.position.set(4, -3, 4);
    scene.add(cyanLight);

    const topLight = new THREE.DirectionalLight(0xf5f7ff, 1.15);
    topLight.position.set(0, 5, 5);
    scene.add(topLight);

    // 1. Glossy Iridescent 3D TorusKnot (scroll-linked journey)
    const knotGeo = new THREE.TorusKnotGeometry(1.3, 0.36, 160, 28);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x121a2b,
      metalness: 0.78,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      iridescence: 0.85,
      iridescenceIOR: 1.3,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    knot.position.set(0, 0, -1.2);
    scene.add(knot);

    // 2. 3D Particle Morphing (Sphere -> Grid/Matrix -> Torus Ring)
    const count = width < 768 ? 200 : 360;
    const sphereTargets = new Float32Array(count * 3);
    const gridTargets = new Float32Array(count * 3);
    const torusTargets = new Float32Array(count * 3);
    const currentPos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const violet = new THREE.Color(0x725cff);
    const cyan = new THREE.Color(0x20d9e8);
    const white = new THREE.Color(0xf5f7ff);

    const cols = Math.ceil(Math.sqrt(count));
    const spacing = 0.42;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Target A: Fibonacci Sphere
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const sr = 2.6 + (i % 5) * 0.08;
      sphereTargets[i3] = sr * Math.sin(phi) * Math.cos(theta);
      sphereTargets[i3 + 1] = sr * Math.cos(phi);
      sphereTargets[i3 + 2] = sr * Math.sin(phi) * Math.sin(theta) - 1.2;

      // Target B: Structured 3D Matrix Grid
      const gx = (i % cols) - cols / 2;
      const gy = Math.floor(i / cols) - cols / 2;
      gridTargets[i3] = gx * spacing * 1.3;
      gridTargets[i3 + 1] = gy * spacing * 0.9;
      gridTargets[i3 + 2] = Math.sin(gx * 0.6) * Math.cos(gy * 0.6) * 0.9 - 1.8;

      // Target C: Tilted Torus Ring
      const u = (i / count) * Math.PI * 2;
      const v = (i % 12) * ((Math.PI * 2) / 12);
      const R = 3.1;
      const r = 0.65;
      torusTargets[i3] = (R + r * Math.cos(v)) * Math.cos(u);
      torusTargets[i3 + 1] = (R + r * Math.cos(v)) * Math.sin(u) * 0.55;
      torusTargets[i3 + 2] = r * Math.sin(v) - 1.4;

      // Start at Sphere
      currentPos[i3] = sphereTargets[i3];
      currentPos[i3 + 1] = sphereTargets[i3 + 1];
      currentPos[i3 + 2] = sphereTargets[i3 + 2];

      const mix = i / count;
      const c = mix < 0.45 ? violet.clone().lerp(cyan, mix / 0.45) : cyan.clone().lerp(white, (mix - 0.45) * 0.4);
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(currentPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const morphParticles = new THREE.Points(pGeo, pMat);
    scene.add(morphParticles);

    // Mouse & Scroll state
    const mouse = { x: 0, y: 0 };
    let targetScroll = 0;
    let smoothScroll = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };
    updateScroll();

    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', updateScroll, { passive: true });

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
      smoothScroll += (targetScroll - smoothScroll) * 0.06;

      // Scroll-linked Camera Journey
      const camZ = 6.2 + Math.sin(smoothScroll * Math.PI) * 2.1; // Close-up at Hero & Contact, wider in middle
      const camX = Math.sin(smoothScroll * Math.PI * 2) * 1.15 + mouse.x * 0.45;
      const camY = Math.cos(smoothScroll * Math.PI) * 0.45 + mouse.y * 0.3;
      camera.position.x += (camX - camera.position.x) * 0.05;
      camera.position.y += (camY - camera.position.y) * 0.05;
      camera.position.z += (camZ - camera.position.z) * 0.05;
      camera.lookAt(0, 0, -1.2);

      // TorusKnot Scroll-Linked Motion & Scale
      knot.rotation.x = t * 0.16 + smoothScroll * Math.PI * 1.4 + mouse.y * 0.25;
      knot.rotation.y = t * 0.22 + smoothScroll * Math.PI * 2.0 + mouse.x * 0.35;
      knot.position.y = Math.sin(t * 0.75) * 0.14;
      const knotScale = 1 - Math.sin(smoothScroll * Math.PI) * 0.28;
      knot.scale.set(knotScale, knotScale, knotScale);

      // Shift light mood smoothly from Violet (top) -> Cyan (mid) -> Balanced (bottom)
      violetLight.intensity = 18 - Math.sin(smoothScroll * Math.PI) * 6;
      cyanLight.intensity = 14 + Math.sin(smoothScroll * Math.PI) * 12;

      // Particle Morphing: 0..0.45 Sphere -> Grid, 0.45..0.8 Grid -> Torus, 0.8..1 Torus -> Sphere
      const posAttr = pGeo.attributes.position;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        let tx, ty, tz;

        if (smoothScroll < 0.4) {
          const k = smoothScroll / 0.4;
          tx = sphereTargets[i3] + (gridTargets[i3] - sphereTargets[i3]) * k;
          ty = sphereTargets[i3 + 1] + (gridTargets[i3 + 1] - sphereTargets[i3 + 1]) * k;
          tz = sphereTargets[i3 + 2] + (gridTargets[i3 + 2] - sphereTargets[i3 + 2]) * k;
        } else if (smoothScroll < 0.78) {
          const k = (smoothScroll - 0.4) / 0.38;
          tx = gridTargets[i3] + (torusTargets[i3] - gridTargets[i3]) * k;
          ty = gridTargets[i3 + 1] + (torusTargets[i3 + 1] - gridTargets[i3 + 1]) * k;
          tz = gridTargets[i3 + 2] + (torusTargets[i3 + 2] - gridTargets[i3 + 2]) * k;
        } else {
          const k = (smoothScroll - 0.78) / 0.22;
          tx = torusTargets[i3] + (sphereTargets[i3] - torusTargets[i3]) * k;
          ty = torusTargets[i3 + 1] + (sphereTargets[i3 + 1] - torusTargets[i3 + 1]) * k;
          tz = torusTargets[i3 + 2] + (sphereTargets[i3 + 2] - torusTargets[i3 + 2]) * k;
        }

        const nx = posAttr.getX(i) + (tx - posAttr.getX(i)) * 0.08;
        const ny = posAttr.getY(i) + (ty - posAttr.getY(i)) * 0.08;
        const nz = posAttr.getZ(i) + (tz - posAttr.getZ(i)) * 0.08;
        posAttr.setXYZ(i, nx, ny, nz);
      }
      posAttr.needsUpdate = true;

      morphParticles.rotation.y = t * 0.08 + mouse.x * 0.15;
      morphParticles.rotation.x = Math.sin(t * 0.12) * 0.1 + mouse.y * 0.1;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', onResize);
      knotGeo.dispose();
      knotMat.dispose();
      pGeo.dispose();
      pMat.dispose();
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
      className="pointer-events-none fixed inset-0 z-0 opacity-55"
    />
  );
}
