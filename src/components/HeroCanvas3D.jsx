import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * HeroCanvas3D: Interaktif 3D Canvas DPS'C Premium
 * - Jaring-jaring luar (Outer Wireframe Net) dipertahankan dengan simpul titik (vertex nodes) presisi.
 * - Jaring-jaring dalam dihilangkan agar geometri inti tampil bersih, tegas, dan berkelas.
 * - Palet warna dan material disempurnakan: perpaduan Obsidian Navy (#0C141A), Titanium Slate (#1E2B37),
 *   aksen Platinum (#FFFFFF), serta pencahayaan 3-titik studio untuk pantulan reflektif yang memukau.
 */
export default function HeroCanvas3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.3);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);
    } catch {
      return;
    }

    // Studio 3-Point Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    // Key Light (Top-Right Front)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    // Fill Light (Bottom-Left Front)
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.6);
    fillLight.position.set(-6, -5, 4);
    scene.add(fillLight);

    // Rim Light (Back-Top) to create edge definition
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.8);
    rimLight.position.set(0, 7, -6);
    scene.add(rimLight);

    // Main Group
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // --- MATERIALS (Improvisasi Warna & Kilau Reflektif) ---
    // 1. Deep Obsidian Navy (Deep, rich, polished)
    const obsidianNavyMat = new THREE.MeshStandardMaterial({
      color: 0x0c141a,
      roughness: 0.18,
      metalness: 0.35,
    });

    // 2. Titanium Steel (Sleek slate-blue tone)
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x18242f,
      roughness: 0.22,
      metalness: 0.6,
    });

    // 3. Platinum Crisp White (Accent highlights)
    const platinumMat = new THREE.MeshStandardMaterial({
      color: 0xf4f6f8,
      roughness: 0.15,
      metalness: 0.4,
    });

    // 4. Outer Wireframe Net Material (Crisp geometric lines)
    const outerWireframeMat = new THREE.MeshBasicMaterial({
      color: 0x0c141a,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });

    // 5. Wireframe Vertex Points Material (Nodes at intersections)
    const vertexPointsMat = new THREE.PointsMaterial({
      color: 0x0c141a,
      size: 0.14,
      sizeAttenuation: true,
    });

    // --- 1. JARING-JARING LUAR (OUTER WIREFRAME CAGE) ---
    const outerNetGroup = new THREE.Group();
    mainGroup.add(outerNetGroup);

    const outerNetGeo = new THREE.IcosahedronGeometry(2.7, 1);
    const outerNetMesh = new THREE.Mesh(outerNetGeo, outerWireframeMat);
    outerNetGroup.add(outerNetMesh);

    // Simpul titik pada persimpangan jaring-jaring
    const vertexPoints = new THREE.Points(outerNetGeo, vertexPointsMat);
    outerNetGroup.add(vertexPoints);

    // Orbital equatorial ring accent around the net
    const orbitRingGeo = new THREE.RingGeometry(2.68, 2.72, 64);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: 0x0c141a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI * 0.5;
    outerNetGroup.add(orbitRing);

    // --- 2. BENTUK INTI GEOMETRI (CLEAN, BOLD, MULTI-TONAL) ---
    const coreGroup = new THREE.Group();
    mainGroup.add(coreGroup);

    // A. Blok 'D' (Upper Left) - Obsidian Navy dengan aksen bevel
    const dGroup = new THREE.Group();
    dGroup.position.set(-0.72, 0.72, 0);

    const dMainGeo = new THREE.BoxGeometry(1.45, 1.45, 1.35);
    const dMesh = new THREE.Mesh(dMainGeo, obsidianNavyMat);
    dGroup.add(dMesh);

    // Platinum accent plate on top facet
    const dAccentGeo = new THREE.BoxGeometry(0.35, 1.46, 1.36);
    const dAccent = new THREE.Mesh(dAccentGeo, platinumMat);
    dAccent.position.set(-0.56, 0, 0);
    dGroup.add(dAccent);
    coreGroup.add(dGroup);

    // B. Cincin Torus 'C' (Upper Right) - Titanium Steel dengan kilau metalik
    const cGeo = new THREE.TorusGeometry(0.88, 0.26, 20, 48, Math.PI * 1.58);
    const cMesh = new THREE.Mesh(cGeo, titaniumMat);
    cMesh.position.set(0.78, 0.78, 0.15);
    cMesh.rotation.z = Math.PI * 0.22;
    coreGroup.add(cMesh);

    // C. Bentuk 'P' (Lower Left) - Titanium Slate
    const pGeo = new THREE.BoxGeometry(1.35, 1.35, 1.25);
    const pMesh = new THREE.Mesh(pGeo, titaniumMat);
    pMesh.position.set(-0.72, -0.72, -0.05);
    coreGroup.add(pMesh);

    // D. Bentuk 'S' Prism (Lower Right) - Polished Obsidian Navy
    const sGeo = new THREE.BoxGeometry(1.3, 1.3, 1.25);
    const sMesh = new THREE.Mesh(sGeo, obsidianNavyMat);
    sMesh.position.set(0.68, -0.72, 0);
    coreGroup.add(sMesh);

    // E. Signature Square Dot (Bottom Right) - Platinum White Accent (Eye-catching)
    const dotGeo = new THREE.BoxGeometry(0.44, 0.44, 0.44);
    const dotMesh = new THREE.Mesh(dotGeo, platinumMat);
    dotMesh.position.set(1.56, -1.38, 0.5);
    coreGroup.add(dotMesh);

    // --- 3. FLOATING MICRO PARTICLES ---
    const particleCount = 14;
    const particleGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      const pMat = i % 3 === 0 ? platinumMat : obsidianNavyMat;
      const pMesh = new THREE.Mesh(particleGeo, pMat);
      pMesh.position.set(
        (Math.random() - 0.5) * 4.8,
        (Math.random() - 0.5) * 4.8,
        (Math.random() - 0.5) * 3.2
      );
      mainGroup.add(pMesh);
      particles.push({
        mesh: pMesh,
        speedY: (Math.random() - 0.5) * 0.005,
        rotSpeed: (Math.random() - 0.5) * 0.015,
      });
    }

    // Pointer Interaction (Smooth Lerp)
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.6;
      targetY = y * 0.45;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 380;
      const newH = container.clientHeight || 380;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth camera/group follow with inertia
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      // Group overall motion
      mainGroup.rotation.y = elapsedTime * 0.28 + currentX;
      mainGroup.rotation.x = Math.sin(elapsedTime * 0.25) * 0.12 - currentY;

      // Outer Net rotates in gentle counter-direction (creates layered depth)
      outerNetGroup.rotation.y = -elapsedTime * 0.18;
      outerNetGroup.rotation.x = Math.cos(elapsedTime * 0.2) * 0.1;

      // Core shapes subtle individual breathing
      dGroup.rotation.y = elapsedTime * 0.15;
      cMesh.rotation.y = -elapsedTime * 0.25;
      cMesh.position.y = 0.78 + Math.sin(elapsedTime * 1.6) * 0.05;

      dotMesh.rotation.y = elapsedTime * 0.6;
      dotMesh.position.y = -1.38 + Math.sin(elapsedTime * 2.2) * 0.06;

      // Floating particles
      particles.forEach((p) => {
        p.mesh.position.y += p.speedY;
        p.mesh.rotation.x += p.rotSpeed;
        p.mesh.rotation.y += p.rotSpeed;
        if (p.mesh.position.y > 2.6) p.mesh.position.y = -2.6;
        if (p.mesh.position.y < -2.6) p.mesh.position.y = 2.6;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        cursor: 'grab',
      }}
      title="Geser atau sentuh kursor untuk memutar jaring-jaring & geometri 3D DPS'C"
    />
  );
}
