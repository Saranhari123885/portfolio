"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Workspace3D() {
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
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 5.2;

    const createCircleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.35, "rgba(0, 229, 255, 0.9)");
        gradient.addColorStop(0.75, "rgba(189, 0, 255, 0.15)");
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 16, 16);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const coreTexture = createCircleTexture();

    const hologramGroup = new THREE.Group();
    scene.add(hologramGroup);

    // Glowing core sphere
    const coreGeom = new THREE.SphereGeometry(0.5, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.8,
    });
    const core = new THREE.Mesh(coreGeom, coreMat);
    hologramGroup.add(core);

    // Inner wireframe shield
    const innerWireGeom = new THREE.SphereGeometry(0.75, 16, 16);
    const innerWireMat = new THREE.MeshBasicMaterial({
      color: 0xbd00ff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const innerWire = new THREE.Mesh(innerWireGeom, innerWireMat);
    hologramGroup.add(innerWire);

    // Outer wireframe network (Icosahedron)
    const outerGeom = new THREE.IcosahedronGeometry(1.5, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const outerShield = new THREE.Mesh(outerGeom, outerMat);
    hologramGroup.add(outerShield);

    // Glowing vertices (holographic nodes)
    const vertices = outerGeom.attributes.position.array;
    const nodeGeometry = new THREE.BufferGeometry();
    const nodePositions = new Float32Array(vertices);
    nodeGeometry.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));

    const nodeMaterial = new THREE.PointsMaterial({
      size: 0.2,
      map: coreTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const shieldNodes = new THREE.Points(nodeGeometry, nodeMaterial);
    hologramGroup.add(shieldNodes);

    // Orbiting particle ring
    const orbitCount = 50;
    const orbitGeometry = new THREE.BufferGeometry();
    const orbitPositions = new Float32Array(orbitCount * 3);

    for (let i = 0; i < orbitCount; i++) {
      const angle = (i / orbitCount) * Math.PI * 2;
      const radius = 2.1;
      orbitPositions[i * 3] = radius * Math.cos(angle);
      orbitPositions[i * 3 + 1] = (Math.random() - 0.5) * 0.35;
      orbitPositions[i * 3 + 2] = radius * Math.sin(angle);
    }

    orbitGeometry.setAttribute("position", new THREE.BufferAttribute(orbitPositions, 3));
    const orbitMaterial = new THREE.PointsMaterial({
      size: 0.12,
      map: coreTexture,
      transparent: true,
      color: 0xff007f,
    });
    const orbitRing = new THREE.Points(orbitGeometry, orbitMaterial);
    hologramGroup.add(orbitRing);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      mouseX = x / (rect.width / 2);
      mouseY = y / (rect.height / 2);
    };

    window.addEventListener("mousemove", handleMouseMove);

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

      targetX += (mouseX - targetX) * 0.08;
      targetY += (mouseY - targetY) * 0.08;

      hologramGroup.rotation.y = elapsedTime * 0.35 + targetX * 0.6;
      hologramGroup.rotation.x = targetY * 0.5;
      
      const pulseScale = 1.0 + Math.sin(elapsedTime * 3.5) * 0.06;
      core.scale.set(pulseScale, pulseScale, pulseScale);
      
      innerWire.rotation.y = -elapsedTime * 0.5;
      outerShield.rotation.z = elapsedTime * 0.1;
      
      orbitRing.rotation.y = elapsedTime * 0.6;
      orbitRing.rotation.x = Math.sin(elapsedTime * 0.3) * 0.2;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      renderer.dispose();
      coreGeom.dispose();
      coreMat.dispose();
      innerWireGeom.dispose();
      innerWireMat.dispose();
      outerGeom.dispose();
      outerMat.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      orbitGeometry.dispose();
      orbitMaterial.dispose();
      coreTexture.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[280px] md:h-[400px] relative flex justify-center items-center interactive-hover"
    />
  );
}
