import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Play, Pause, ZoomIn, ZoomOut, RotateCcw, Box, Globe, Info } from 'lucide-react';
import { planetsData } from '../data/planetsData';

interface Universal3DPlanetViewerProps {
  planetId: string;
  title: string;
  className?: string;
  height?: string;
}

/** Seeded pseudo-random generator for deterministic planetary surface features */
function seededRandom(seedStr: string) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Generates deterministic, body-specific equirectangular textures for all 13 worlds + Sun */
function createPlanetTexture(planetId: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const id = planetId.toLowerCase();
  const rand = seededRandom(id);

  switch (id) {
    case 'sun': {
      const grad = ctx.createRadialGradient(512, 256, 50, 512, 256, 500);
      grad.addColorStop(0, '#fff7ed');
      grad.addColorStop(0.3, '#fb923c');
      grad.addColorStop(0.7, '#ea580c');
      grad.addColorStop(1, '#9a3412');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.4)';
      for (let i = 0; i < 160; i++) {
        ctx.beginPath();
        ctx.arc(rand() * 1024, rand() * 512, rand() * 28 + 5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'mercury': {
      ctx.fillStyle = '#64748b';
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 240; i++) {
        const x = rand() * 1024;
        const y = rand() * 512;
        const r = rand() * 16 + 2;
        ctx.fillStyle = i % 2 === 0 ? '#475569' : '#334155';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Caloris Basin & bright ray craters
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.ellipse(380, 220, 62, 48, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#cbd5e1';
      for (let i = 0; i < 45; i++) {
        ctx.beginPath();
        ctx.arc(rand() * 1024, rand() * 512, rand() * 3.5 + 1, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'venus': {
      const grad = ctx.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0, '#fef3c7');
      grad.addColorStop(0.25, '#eab308');
      grad.addColorStop(0.55, '#ca8a04');
      grad.addColorStop(0.8, '#f59e0b');
      grad.addColorStop(1, '#fef3c7');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);
      // Chevron cloud bands
      for (let i = 0; i < 55; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(254, 249, 195, 0.26)' : 'rgba(180, 83, 9, 0.18)';
        ctx.fillRect(0, rand() * 512, 1024, rand() * 18 + 6);
      }
      break;
    }
    case 'earth': {
      ctx.fillStyle = '#0f2b48';
      ctx.fillRect(0, 0, 1024, 512);
      ctx.fillStyle = '#1e3a8a';
      ctx.beginPath(); ctx.ellipse(250, 180, 180, 100, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(700, 160, 220, 120, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1e482d';
      ctx.beginPath();
      ctx.moveTo(120, 90); ctx.lineTo(240, 70); ctx.lineTo(300, 120);
      ctx.lineTo(260, 170); ctx.lineTo(200, 210); ctx.lineTo(110, 130); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(210, 240); ctx.lineTo(290, 260); ctx.lineTo(320, 310);
      ctx.lineTo(270, 400); ctx.lineTo(220, 440); ctx.lineTo(200, 360); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(460, 80); ctx.lineTo(820, 60); ctx.lineTo(890, 160);
      ctx.lineTo(800, 210); ctx.lineTo(680, 240); ctx.lineTo(540, 190); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(490, 180); ctx.lineTo(620, 190); ctx.lineTo(660, 280);
      ctx.lineTo(590, 390); ctx.lineTo(520, 340); ctx.lineTo(480, 240); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(780, 310); ctx.lineTo(890, 300); ctx.lineTo(910, 370);
      ctx.lineTo(810, 390); ctx.lineTo(760, 340); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#b48348';
      ctx.beginPath(); ctx.ellipse(560, 200, 90, 35, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 1024, 24);
      ctx.fillRect(0, 488, 1024, 24);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      for (let i = 0; i < 40; i++) {
        ctx.beginPath();
        ctx.ellipse(rand() * 1024, rand() * 512, rand() * 75 + 20, rand() * 14 + 6, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'mars': {
      const grad = ctx.createLinearGradient(0, 0, 1024, 512);
      grad.addColorStop(0, '#c2410c');
      grad.addColorStop(0.5, '#b91c1c');
      grad.addColorStop(1, '#9a3412');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);
      ctx.fillStyle = '#450a0a';
      ctx.beginPath(); ctx.ellipse(450, 250, 200, 15, -0.08, 0, Math.PI * 2); ctx.fill(); // Valles Marineris
      ctx.beginPath(); ctx.ellipse(650, 350, 90, 58, 0, 0, Math.PI * 2); ctx.fill(); // Hellas Planitia
      ctx.fillStyle = '#7f1d1d';
      ctx.beginPath(); ctx.arc(310, 210, 28, 0, Math.PI * 2); ctx.fill(); // Olympus Mons
      ctx.fillStyle = '#fef2f2';
      ctx.fillRect(0, 0, 1024, 22);
      ctx.fillRect(0, 492, 1024, 20);
      break;
    }
    case 'jupiter': {
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(0, 0, 1024, 512);
      const bands = ['#fed7aa', '#c2410c', '#ffedd5', '#9a3412', '#ffedd5', '#ea580c', '#fff7ed'];
      bands.forEach((color, idx) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, idx * 73, 1024, 48);
      });
      ctx.fillStyle = '#991b1b';
      ctx.beginPath(); ctx.ellipse(650, 305, 62, 36, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath(); ctx.ellipse(650, 305, 42, 22, 0, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'saturn': {
      ctx.fillStyle = '#eab308';
      ctx.fillRect(0, 0, 1024, 512);
      const bands = ['#fef08a', '#ca8a04', '#fef9c3', '#a16207', '#fef08a'];
      bands.forEach((color, idx) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, idx * 100, 1024, 62);
      });
      break;
    }
    case 'uranus': {
      const grad = ctx.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0, '#a5f3fc');
      grad.addColorStop(0.5, '#22d3ee');
      grad.addColorStop(1, '#0891b2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);
      break;
    }
    case 'neptune': {
      const grad = ctx.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0, '#1d4ed8');
      grad.addColorStop(0.5, '#2563eb');
      grad.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);
      ctx.fillStyle = '#172554';
      ctx.beginPath(); ctx.ellipse(420, 260, 56, 30, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(224, 242, 254, 0.55)';
      ctx.fillRect(150, 228, 340, 5);
      ctx.fillRect(520, 315, 220, 4);
      break;
    }
    case 'ceres': {
      ctx.fillStyle = '#52525b';
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 200; i++) {
        ctx.fillStyle = i % 3 === 0 ? '#3f3f46' : '#71717a';
        ctx.beginPath();
        ctx.arc(rand() * 1024, rand() * 512, rand() * 18 + 3, 0, Math.PI * 2);
        ctx.fill();
      }
      // Bright Occator Crater sodium-carbonate faculae spots
      ctx.fillStyle = '#27272a';
      ctx.beginPath(); ctx.arc(540, 220, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.arc(540, 220, 11, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(556, 225, 6, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'pluto': {
      const grad = ctx.createLinearGradient(0, 0, 1024, 512);
      grad.addColorStop(0, '#d6b89c');
      grad.addColorStop(0.5, '#c29b78');
      grad.addColorStop(1, '#e7d5c3');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);
      // Dark reddish Cthulhu Macula equatorial belt
      ctx.fillStyle = '#5c2614';
      ctx.beginPath();
      ctx.ellipse(270, 305, 195, 72, 0.08, 0, Math.PI * 2);
      ctx.fill();
      // Tombaugh Regio bright nitrogen glacier heart shape
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.ellipse(540, 250, 105, 95, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(635, 235, 72, 68, 0.25, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'haumea': {
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#cbd5e1' : '#f1f5f9';
        ctx.beginPath();
        ctx.arc(rand() * 1024, rand() * 512, rand() * 24 + 5, 0, Math.PI * 2);
        ctx.fill();
      }
      // Known dark reddish crystalline spot
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.ellipse(460, 256, 75, 48, 0.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'makemake': {
      const grad = ctx.createLinearGradient(0, 0, 1024, 512);
      grad.addColorStop(0, '#9a4f34');
      grad.addColorStop(0.5, '#b45309');
      grad.addColorStop(1, '#78350f');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);
      ctx.fillStyle = 'rgba(254, 215, 170, 0.32)';
      for (let i = 0; i < 60; i++) {
        ctx.beginPath();
        ctx.arc(rand() * 1024, rand() * 512, rand() * 32 + 8, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'eris': {
      const grad = ctx.createLinearGradient(0, 0, 1024, 512);
      grad.addColorStop(0, '#f1f5f9');
      grad.addColorStop(0.5, '#cbd5e1');
      grad.addColorStop(1, '#e2e8f0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 70; i++) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
        ctx.beginPath();
        ctx.arc(rand() * 1024, rand() * 512, rand() * 20 + 4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    default: {
      ctx.fillStyle = '#64748b';
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 50; i++) {
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(rand() * 1024, rand() * 512, rand() * 20 + 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export const Universal3DPlanetViewer: React.FC<Universal3DPlanetViewerProps> = ({
  planetId,
  title,
  className = '',
  height = 'h-[360px] sm:h-[480px]',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isRotating, setIsRotating] = useState(true);
  const isRotatingRef = useRef(true);
  const [showInfoOverlay, setShowInfoOverlay] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const planetMeshRef = useRef<THREE.Mesh | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });

  const idLower = planetId.toLowerCase();
  const planetRecord = planetsData.find((p) => p.id.toLowerCase() === idLower);

  useEffect(() => {
    isRotatingRef.current = isRotating;
  }, [isRotating]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    setWebglError(false);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const width = Math.max(240, mount.clientWidth);
    const heightPx = Math.max(240, mount.clientHeight);

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / heightPx, 0.1, 1000);
    camera.position.z = idLower === 'saturn' || idLower === 'haumea' ? 5.1 : 4.2;
    cameraRef.current = camera;

    renderer.setSize(width, heightPx);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.75);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    const texture = createPlanetTexture(idLower);
    const geometry = new THREE.SphereGeometry(1.45, 56, 56);

    const isSun = idLower === 'sun';
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: isSun ? 0.1 : 0.65,
      metalness: 0.08,
      emissive: isSun ? new THREE.Color(0xf59e0b) : new THREE.Color(0x000000),
      emissiveIntensity: isSun ? 0.8 : 0,
    });

    const planetMesh = new THREE.Mesh(geometry, material);

    // Accurate axial inclinations and non-spherical Haumea triaxial shape
    if (idLower === 'haumea') {
      planetMesh.scale.set(1.38, 1.05, 0.72);
      planetMesh.rotation.z = 0.25;
    } else if (idLower === 'uranus') {
      planetMesh.rotation.z = (97.77 * Math.PI) / 180;
    } else if (idLower === 'earth') {
      planetMesh.rotation.z = (23.44 * Math.PI) / 180;
    } else if (idLower === 'mars') {
      planetMesh.rotation.z = (25.19 * Math.PI) / 180;
    } else if (idLower === 'saturn') {
      planetMesh.rotation.z = (26.73 * Math.PI) / 180;
    } else if (idLower === 'neptune') {
      planetMesh.rotation.z = (28.32 * Math.PI) / 180;
    } else if (idLower === 'pluto') {
      planetMesh.rotation.z = (122.53 * Math.PI) / 180;
    }

    scene.add(planetMesh);
    planetMeshRef.current = planetMesh;

    // Planetary Ring Systems: Saturn, Uranus, Haumea
    if (idLower === 'saturn' || idLower === 'uranus' || idLower === 'haumea') {
      const innerR = idLower === 'saturn' ? 1.85 : idLower === 'haumea' ? 2.15 : 1.85;
      const outerR = idLower === 'saturn' ? 3.25 : idLower === 'haumea' ? 2.35 : 2.35;
      const ringGeo = new THREE.RingGeometry(innerR, outerR, 72);
      const ringCanvas = document.createElement('canvas');
      ringCanvas.width = 256;
      ringCanvas.height = 1;
      const rctx = ringCanvas.getContext('2d')!;
      const rgrad = rctx.createLinearGradient(0, 0, 256, 0);
      if (idLower === 'saturn') {
        rgrad.addColorStop(0, 'rgba(234, 179, 8, 0)');
        rgrad.addColorStop(0.18, 'rgba(253, 224, 71, 0.92)');
        rgrad.addColorStop(0.45, 'rgba(202, 138, 4, 0.78)');
        rgrad.addColorStop(0.55, 'rgba(15, 23, 42, 0.12)'); // Cassini Division hint
        rgrad.addColorStop(0.65, 'rgba(254, 240, 138, 0.9)');
        rgrad.addColorStop(1, 'rgba(234, 179, 8, 0)');
      } else {
        rgrad.addColorStop(0, 'rgba(148, 163, 184, 0)');
        rgrad.addColorStop(0.5, 'rgba(203, 213, 225, 0.55)');
        rgrad.addColorStop(1, 'rgba(148, 163, 184, 0)');
      }
      rctx.fillStyle = rgrad;
      rctx.fillRect(0, 0, 256, 1);

      const ringTex = new THREE.CanvasTexture(ringCanvas);
      const ringMat = new THREE.MeshStandardMaterial({
        map: ringTex,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: idLower === 'saturn' ? 0.88 : 0.45,
      });

      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      if (idLower === 'haumea') {
        // Keep ring circular around triaxial Haumea rather than inheriting ellipsoid scaling
        ringMesh.rotation.z = 0.25;
        scene.add(ringMesh);
      } else {
        planetMesh.add(ringMesh);
      }
    }

    // Subtle Atmospheric Limb Glow for planets with dense atmospheres
    if (['earth', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'].includes(idLower)) {
      const atmosphereGeo = new THREE.SphereGeometry(1.53, 48, 48);
      const atmoColor =
        idLower === 'earth'
          ? 0x38bdf8
          : idLower === 'mars'
            ? 0xf87171
            : idLower === 'venus'
              ? 0xfbbf24
              : idLower === 'uranus' || idLower === 'neptune'
                ? 0x22d3ee
                : 0x94a3b8;
      const atmosphereMat = new THREE.MeshBasicMaterial({
        color: atmoColor,
        side: THREE.BackSide,
        transparent: true,
        opacity: 0.14,
      });
      scene.add(new THREE.Mesh(atmosphereGeo, atmosphereMat));
    }

    let animationFrameId = 0;
    const spinDirection = idLower === 'venus' || idLower === 'uranus' || idLower === 'pluto' ? -1 : 1;
    const spinRate = idLower === 'haumea' ? 0.01 : 0.004;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (planetMeshRef.current && isRotatingRef.current && !isDragging.current) {
        planetMeshRef.current.rotation.y += spinRate * spinDirection;
      }
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mount || !rendererRef.current || !cameraRef.current) return;
      const w = Math.max(240, mount.clientWidth);
      const h = Math.max(240, mount.clientHeight);
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(mount);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      if (mount && renderer.domElement && renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [idLower]);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !planetMeshRef.current) return;
    const deltaX = e.clientX - previousMousePosition.current.x;
    const deltaY = e.clientY - previousMousePosition.current.y;
    planetMeshRef.current.rotation.y += deltaX * 0.008;
    planetMeshRef.current.rotation.x += deltaY * 0.008;
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    isDragging.current = true;
    previousMousePosition.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current || !planetMeshRef.current || e.touches.length !== 1) return;
    const t = e.touches[0];
    const deltaX = t.clientX - previousMousePosition.current.x;
    const deltaY = t.clientY - previousMousePosition.current.y;
    planetMeshRef.current.rotation.y += deltaX * 0.008;
    planetMeshRef.current.rotation.x += deltaY * 0.008;
    previousMousePosition.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  const handleZoom = (direction: 'in' | 'out') => {
    if (!cameraRef.current) return;
    if (direction === 'in') {
      cameraRef.current.position.z = Math.max(2.3, cameraRef.current.position.z - 0.6);
    } else {
      cameraRef.current.position.z = Math.min(8.0, cameraRef.current.position.z + 0.6);
    }
  };

  const handleReset = () => {
    if (!cameraRef.current || !planetMeshRef.current) return;
    cameraRef.current.position.z = idLower === 'saturn' || idLower === 'haumea' ? 5.1 : 4.2;
    planetMeshRef.current.rotation.x = 0;
    planetMeshRef.current.rotation.y = 0;
  };

  return (
    <div className={`glass-panel rounded-3xl overflow-hidden border border-slate-200 dark:border-cyan-500/20 shadow-2xl relative ${className}`}>
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-white/10 bg-white/60 dark:bg-slate-900/60 z-10 relative">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
            <Globe className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="font-mono text-xs font-bold text-slate-800 dark:text-cyan-300 uppercase tracking-wider truncate">
              Interactive 3D Model — {title}
            </h4>
            <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate">
              {idLower === 'haumea'
                ? 'Approximate Triaxial Ellipsoid & Ring Visualization'
                : idLower === 'saturn'
                  ? 'Orbital Ring Plane & Axial Tilt Simulation'
                  : 'Procedural Surface Approximation · True Axial Orientation'}
            </p>
          </div>
        </div>

        {/* Controls Toolbar */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowInfoOverlay(!showInfoOverlay)}
            className={`p-1.5 rounded-lg glass-button transition-colors ${
              showInfoOverlay ? 'text-cyan-400 bg-cyan-500/20' : 'text-slate-700 dark:text-slate-300 hover:text-cyan-400'
            }`}
            title="Toggle Details Telemetry"
            aria-label="Toggle 3D model info"
          >
            <Info className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setIsRotating(!isRotating)}
            className="p-1.5 rounded-lg glass-button text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            title={isRotating ? 'Pause Rotation' : 'Auto Rotate'}
            aria-label={isRotating ? 'Pause 3D rotation' : 'Resume 3D rotation'}
          >
            {isRotating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => handleZoom('in')}
            className="p-1.5 rounded-lg glass-button text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            title="Zoom In"
            aria-label="Zoom in 3D view"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => handleZoom('out')}
            className="p-1.5 rounded-lg glass-button text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            title="Zoom Out"
            aria-label="Zoom out 3D view"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-lg glass-button text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            title="Reset Orientation"
            aria-label="Reset 3D orientation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Details Telemetry Overlay Card */}
      {showInfoOverlay && (
        <div className="absolute top-20 sm:top-16 left-4 right-4 sm:left-auto sm:right-4 z-20 sm:w-72 glass-panel p-4 rounded-2xl border border-cyan-500/30 bg-slate-950/90 text-xs font-mono text-slate-300 space-y-2 animate-fade-in-up">
          <div className="flex items-center justify-between font-bold text-cyan-300 border-b border-white/10 pb-1">
            <span>{title} Model Note</span>
            <button type="button" onClick={() => setShowInfoOverlay(false)} className="text-slate-400 hover:text-white p-1">
              ✕
            </button>
          </div>
          <p className="text-[11px] font-sans text-slate-200 leading-relaxed">
            Axial inclination ({planetRecord?.orbit.axialTilt || 'calibrated'}), spin direction, and gross shape are calibrated to NASA JPL ephemeris values; surface textures are procedural scientific visualizations.
          </p>
          <div className="text-[10px] text-cyan-400">
            Status: {webglError ? '2D Graceful Fallback' : 'WebGL Active'}
          </div>
        </div>
      )}

      {/* WebGL Canvas Container or Graceful Fallback */}
      {webglError ? (
        <div className={`w-full ${height} bg-black flex flex-col items-center justify-center p-6 text-center space-y-3`}>
          {planetRecord?.image && (
            <img src={planetRecord.image} alt={title} className="max-h-56 object-contain rounded-xl" />
          )}
          <p className="text-xs font-mono text-slate-300">
            Interactive WebGL is disabled or unavailable on this browser; showing verified planetary reference view instead.
          </p>
        </div>
      ) : (
        <div
          ref={mountRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`w-full ${height} bg-slate-950 cursor-grab active:cursor-grabbing relative overflow-hidden touch-none`}
        />
      )}

      {/* Footer Info */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-2.5 border-t border-slate-200 dark:border-white/10 bg-white/40 dark:bg-slate-900/40 text-[10px] font-mono text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <Box className="w-3 h-3 text-cyan-500 shrink-0" />
          Drag to rotate 360° • Zoom / Pause / Reset controls
        </span>
        <span className="text-cyan-600 dark:text-cyan-400 font-bold">
          {idLower === 'eris' || idLower === 'makemake' || idLower === 'haumea'
            ? 'Approximate Surface Visualization (WebGL)'
            : 'Interactive Client WebGL Renderer'}
        </span>
      </div>
    </div>
  );
};
