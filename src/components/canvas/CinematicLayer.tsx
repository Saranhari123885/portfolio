"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function CinematicLayer() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    // WebGL Renderer with Alpha transparent channel
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Perspective Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 5;

    // Helper to generate warm bokeh circle gradient texture
    const createBokehTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Soft radial gradient
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.2, "rgba(255, 240, 220, 0.9)");
        gradient.addColorStop(0.5, "rgba(255, 122, 0, 0.4)"); // Warm orange glow
        gradient.addColorStop(0.8, "rgba(255, 80, 0, 0.08)");
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const bokehTexture = createBokehTexture();

    // Generate Particles data
    const particleCount = 180;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    // Store dynamics (speeds, phase offsets, amplitudes)
    const dynamics = [] as {
      speedX: number;
      speedY: number;
      speedZ: number;
      phase: number;
      amp: number;
    }[];

    const warmOrange = new THREE.Color("#ff7a00");
    const softWhite = new THREE.Color("#ffffff");
    const lightGold = new THREE.Color("#ffc83b");

    for (let i = 0; i < particleCount; i++) {
      // Random placement inside a box volume
      const x = (Math.random() - 0.5) * 8;
      const y = (Math.random() - 0.5) * 6;
      const z = (Math.random() - 0.5) * 4;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Color selection (blended orange, gold, and white particles)
      const colorMix = new THREE.Color();
      const rand = Math.random();
      if (rand < 0.5) {
        colorMix.copy(warmOrange).lerp(lightGold, Math.random());
      } else if (rand < 0.85) {
        colorMix.copy(softWhite).lerp(lightGold, Math.random() * 0.5);
      } else {
        colorMix.set("#ffffff");
      }

      colors[i * 3] = colorMix.r;
      colors[i * 3 + 1] = colorMix.g;
      colors[i * 3 + 2] = colorMix.b;

      // Dynamic motion parameters
      dynamics.push({
        speedX: (Math.random() - 0.5) * 0.02,
        speedY: 0.04 + Math.random() * 0.06, // Drift upwards
        speedZ: (Math.random() - 0.5) * 0.02,
        phase: Math.random() * Math.PI * 2,
        amp: 0.1 + Math.random() * 0.2,
      });
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Particle Shader-like Point Material with Additive blending for glow overlaps
    const material = new THREE.PointsMaterial({
      size: 0.28,
      map: bokehTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true,
      opacity: 0.85,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Mouse Parallax variables
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) / 250;
      mouseY = (event.clientY - window.innerHeight / 2) / 250;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationFrameId: number;
    const timer = new THREE.Timer();

    const animate = (timestamp?: number) => {
      timer.update(timestamp);
      const elapsedTime = timer.getElapsed();
      const posArray = geometry.attributes.position.array as Float32Array;

      // Update particle positions based on sine-wave float oscillations
      for (let i = 0; i < particleCount; i++) {
        const dyn = dynamics[i];
        
        // Sine wave offset on X-axis (slow left-right float)
        posArray[i * 3] += Math.sin(elapsedTime * 0.5 + dyn.phase) * 0.0015;
        
        // Float upwards on Y-axis
        posArray[i * 3 + 1] += dyn.speedY * 0.05;
        
        // Slight drift on Z-axis
        posArray[i * 3 + 2] += Math.cos(elapsedTime * 0.3 + dyn.phase) * 0.001;

        // Reset particle if it drifts above boundary
        if (posArray[i * 3 + 1] > 3) {
          posArray[i * 3 + 1] = -3;
          posArray[i * 3] = (Math.random() - 0.5) * 8;
        }
      }
      
      geometry.attributes.position.needsUpdate = true;

      // Smooth mouse camera parallax
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      camera.position.x = targetX;
      camera.position.y = -targetY;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup resources
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      renderer.dispose();
      geometry.dispose();
      material.dispose();
      bokehTexture.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
