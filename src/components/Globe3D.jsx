import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function latLngToVec3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const HUB_KOLKATA = { lat: 22.57, lng: 88.36 };
const DESTINATIONS = [
  { lat: 40.71, lng: -74.01 },  // New York
  { lat: 51.51, lng: -0.13 },   // London
  { lat: 25.2, lng: 55.27 },    // Dubai
  { lat: 1.35, lng: 103.82 },   // Singapore
  { lat: -33.87, lng: 151.21 }, // Sydney
];

export function Globe3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 260;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 4.4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    // Tilt so India / Asia faces the viewer nicely
    globeGroup.rotation.y = -2.4;
    globeGroup.rotation.x = 0.28;
    scene.add(globeGroup);

    const RADIUS = 1.45;

    // 1. Dark Core Sphere
    const coreGeo = new THREE.SphereGeometry(RADIUS * 0.985, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x0b1020,
      transparent: true,
      opacity: 0.78,
    });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    // 2. Wireframe Grid Sphere
    const wireGeo = new THREE.SphereGeometry(RADIUS, 24, 16);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x725cff,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 3. Surface Dot Lattice
    const dotCount = 260;
    const dotPos = new Float32Array(dotCount * 3);
    for (let i = 0; i < dotCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / dotCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      dotPos[i * 3] = RADIUS * 1.005 * Math.sin(phi) * Math.cos(theta);
      dotPos[i * 3 + 1] = RADIUS * 1.005 * Math.cos(phi);
      dotPos[i * 3 + 2] = RADIUS * 1.005 * Math.sin(phi) * Math.sin(theta);
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPos, 3));
    const dotMat = new THREE.PointsMaterial({
      color: 0x20d9e8,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
    });
    globeGroup.add(new THREE.Points(dotGeo, dotMat));

    // 4. Hub Marker (Kolkata, India)
    const originVec = latLngToVec3(HUB_KOLKATA.lat, HUB_KOLKATA.lng, RADIUS * 1.02);
    const hubMarkerGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const hubMarkerMat = new THREE.MeshBasicMaterial({ color: 0x20d9e8 });
    const hubMarker = new THREE.Mesh(hubMarkerGeo, hubMarkerMat);
    hubMarker.position.copy(originVec);
    globeGroup.add(hubMarker);

    const pulseGeo = new THREE.RingGeometry(0.075, 0.105, 32);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0x20d9e8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75,
    });
    const pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
    pulseRing.position.copy(originVec);
    pulseRing.lookAt(originVec.clone().multiplyScalar(2));
    globeGroup.add(pulseRing);

    // 5. Glowing Great-Circle Arcs & Traveling Pulses
    const arcObjects = [];
    const arcGeometries = [];
    const arcMaterials = [];
    const destMarkerGeo = new THREE.SphereGeometry(0.035, 12, 12);
    const destMarkerMat = new THREE.MeshBasicMaterial({ color: 0xa78bfa });

    DESTINATIONS.forEach((dest, idx) => {
      const destVec = latLngToVec3(dest.lat, dest.lng, RADIUS * 1.02);
      const midVec = originVec
        .clone()
        .add(destVec)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(RADIUS * 1.38);

      const curve = new THREE.QuadraticBezierCurve3(originVec, midVec, destVec);
      const pts = curve.getPoints(48);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: idx % 2 === 0 ? 0x20d9e8 : 0x725cff,
        transparent: true,
        opacity: 0.65,
      });
      globeGroup.add(new THREE.Line(lineGeo, lineMat));
      arcGeometries.push(lineGeo);
      arcMaterials.push(lineMat);

      const marker = new THREE.Mesh(destMarkerGeo, destMarkerMat);
      marker.position.copy(destVec);
      globeGroup.add(marker);

      const packet = new THREE.Mesh(
        new THREE.SphereGeometry(0.028, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xf5f7ff })
      );
      globeGroup.add(packet);
      arcObjects.push({ curve, packet, offset: idx * 0.2 });
    });

    // Drag to rotate
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      globeGroup.rotation.y += dx * 0.008;
      globeGroup.rotation.x = Math.max(
        -0.8,
        Math.min(0.8, globeGroup.rotation.x + dy * 0.008)
      );
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 260;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const clock = new THREE.Clock();
    let rafId;

    const animate = () => {
      const t = clock.getElapsedTime();

      if (!isDragging) {
        globeGroup.rotation.y += 0.0032;
      }

      // Pulse hub ring
      const pScale = 1 + (Math.sin(t * 2.5) * 0.5 + 0.5) * 0.85;
      pulseRing.scale.set(pScale, pScale, 1);
      pulseMat.opacity = 0.85 - (pScale - 1) * 0.7;

      // Move packets along arcs
      arcObjects.forEach(({ curve, packet, offset }) => {
        const progress = (t * 0.28 + offset) % 1;
        packet.position.copy(curve.getPoint(progress));
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      hubMarkerGeo.dispose();
      hubMarkerMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      destMarkerGeo.dispose();
      destMarkerMat.dispose();
      arcGeometries.forEach((g) => g.dispose());
      arcMaterials.forEach((m) => m.dispose());
      if (dom.parentNode === container) container.removeChild(dom);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="rounded-2xl border border-slate-400/15 bg-[#121A2B]/80 backdrop-blur-xl p-4 sm:p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-[#20D9E8]">
            Global Coordination
          </p>
          <p className="text-sm font-semibold text-[#F5F7FF]">
            Kolkata · India → Worldwide
          </p>
        </div>
        <span className="text-[10px] font-mono text-[#94A3B8]">Drag to spin</span>
      </div>
      <div ref={containerRef} className="w-full h-[240px] sm:h-[260px]" />
    </div>
  );
}
