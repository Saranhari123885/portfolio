"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ParticleUniverse() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 8;

    const createCircleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.35, "rgba(0, 229, 255, 0.75)");
        gradient.addColorStop(0.7, "rgba(189, 0, 255, 0.2)");
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 16, 16);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const particleTexture = createCircleTexture();

    const particleCount = 1400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorCyan = new THREE.Color("#00e5ff");
    const colorPurple = new THREE.Color("#bd00ff");
    const colorPink = new THREE.Color("#ff007f");

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 3.5 + Math.random() * 9.0;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const mixedColor = colorCyan.clone();
      const rand = Math.random();
      if (rand < 0.45) {
        mixedColor.lerp(colorPurple, Math.random());
      } else if (rand < 0.85) {
        mixedColor.lerp(colorPink, Math.random());
      } else {
        mixedColor.set("#ffffff");
      }

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.12,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Holographic Rings (Cyber Rings)
    const ringsGroup = new THREE.Group();
    
    const torusGeom1 = new THREE.TorusGeometry(3.6, 0.012, 8, 120);
    const torusMat1 = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(torusGeom1, torusMat1);
    ringsGroup.add(ring1);

    const torusGeom2 = new THREE.TorusGeometry(4.0, 0.008, 6, 90);
    const torusMat2 = new THREE.MeshBasicMaterial({
      color: 0xbd00ff,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
    });
    const ring2 = new THREE.Mesh(torusGeom2, torusMat2);
    ring2.rotation.x = Math.PI / 2.2;
    ringsGroup.add(ring2);

    const torusGeom3 = new THREE.TorusGeometry(4.5, 0.005, 4, 75);
    const torusMat3 = new THREE.MeshBasicMaterial({
      color: 0xff007f,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
    });
    const ring3 = new THREE.Mesh(torusGeom3, torusMat3);
    ring3.rotation.y = Math.PI / 3.6;
    ringsGroup.add(ring3);

    scene.add(ringsGroup);

    // Light ambient setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) / 150;
      mouseY = (event.clientY - window.innerHeight / 2) / 150;
    };

    window.addEventListener("mousemove", handleMouseMove);

    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll);

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    let animationFrameId: number;
    const timer = new THREE.Timer();

    const animate = (timestamp?: number) => {
      timer.update(timestamp);
      const elapsedTime = timer.getElapsed();

      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      particles.rotation.y = elapsedTime * 0.015 + targetX * 0.08;
      particles.rotation.x = elapsedTime * 0.008 + targetY * 0.08;
      particles.position.z = scrollY * -0.0018;

      ring1.rotation.z = elapsedTime * 0.08;
      ring2.rotation.y = -elapsedTime * 0.12;
      ring3.rotation.x = elapsedTime * 0.06;

      ringsGroup.rotation.y = targetX * 0.15;
      ringsGroup.rotation.x = targetY * 0.15;
      ringsGroup.position.z = scrollY * -0.003;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      renderer.dispose();
      geometry.dispose();
      material.dispose();
      torusGeom1.dispose();
      torusMat1.dispose();
      torusGeom2.dispose();
      torusMat2.dispose();
      torusGeom3.dispose();
      torusMat3.dispose();
      particleTexture.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-70"
      style={{ zIndex: 0 }}
    />
  );
}
