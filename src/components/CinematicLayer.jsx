'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CinematicLayer() {
  const containerRef = useRef(null);
  
  // Keep track of mouse positions for parallax
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    // Check for user preference of reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Configurations
    const isMobile = window.innerWidth < 768;
    const desktopParticleCount = 800;
    const mobileParticleCount = 320; // 60% reduction
    const particleCount = isMobile ? mobileParticleCount : desktopParticleCount;
    
    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Function to generate a soft circle texture programmatically
    // This gives us beautiful soft bokeh circles without external assets
    const createCircleTexture = (colorHex, opacity = 1) => {
      const size = 64;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      
      const center = size / 2;
      const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
      gradient.addColorStop(0, `rgba(${parseInt(colorHex.slice(1,3), 16)}, ${parseInt(colorHex.slice(3,5), 16)}, ${parseInt(colorHex.slice(5,7), 16)}, ${opacity})`);
      gradient.addColorStop(0.3, `rgba(${parseInt(colorHex.slice(1,3), 16)}, ${parseInt(colorHex.slice(3,5), 16)}, ${parseInt(colorHex.slice(5,7), 16)}, 0.4)`);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
      
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    };

    // Color definitions
    const amberColor = '#E8A840';
    const blueColor = '#3B82F6';

    const amberTexture = createCircleTexture(amberColor, 0.9);
    const blueTexture = createCircleTexture(blueColor, 0.9);

    // Particle geometries
    const amberGeometry = new THREE.BufferGeometry();
    const blueGeometry = new THREE.BufferGeometry();

    const amberPositions = new Float32Array(particleCount * 3);
    const bluePositions = new Float32Array(particleCount * 3);

    // Velocities and details
    const amberVelocities = new Float32Array(particleCount);
    const blueVelocities = new Float32Array(particleCount);
    const particleSizes = new Float32Array(particleCount);

    const boxWidth = 50;
    const boxHeight = 40;
    const boxDepth = 20;

    for (let i = 0; i < particleCount; i++) {
      // Randomly spread in box
      amberPositions[i * 3] = (Math.random() - 0.5) * boxWidth;
      amberPositions[i * 3 + 1] = (Math.random() - 0.5) * boxHeight;
      amberPositions[i * 3 + 2] = (Math.random() - 0.5) * boxDepth - 5; // offset slightly back

      bluePositions[i * 3] = (Math.random() - 0.5) * boxWidth;
      bluePositions[i * 3 + 1] = (Math.random() - 0.5) * boxHeight;
      bluePositions[i * 3 + 2] = (Math.random() - 0.5) * boxDepth - 5;

      // Vertical drift speeds
      amberVelocities[i] = 0.01 + Math.random() * 0.02;
      blueVelocities[i] = 0.01 + Math.random() * 0.02;

      // Different sizes for depth depth-rich feeling
      particleSizes[i] = 0.15 + Math.random() * 0.35;
    }

    amberGeometry.setAttribute('position', new THREE.BufferAttribute(amberPositions, 3));
    blueGeometry.setAttribute('position', new THREE.BufferAttribute(bluePositions, 3));

    // Particle materials with additive blending and low opacity
    const amberMaterial = new THREE.PointsMaterial({
      size: 0.8,
      map: amberTexture,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const blueMaterial = new THREE.PointsMaterial({
      size: 0.8,
      map: blueTexture,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    // Create point systems
    const amberParticles = new THREE.Points(amberGeometry, amberMaterial);
    const blueParticles = new THREE.Points(blueGeometry, blueMaterial);

    scene.add(amberParticles);
    scene.add(blueParticles);

    // Track mouse move for parallax
    const handleMouseMove = (e) => {
      if (prefersReducedMotion) return;
      // Normalize to -1 to 1
      targetMouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Handle Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // 1. Particle Drift logic
      if (!prefersReducedMotion) {
        const amberPos = amberGeometry.attributes.position.array;
        const bluePos = blueGeometry.attributes.position.array;

        for (let i = 0; i < particleCount; i++) {
          // Amber rising (Y positive)
          amberPos[i * 3 + 1] += amberVelocities[i];
          if (amberPos[i * 3 + 1] > boxHeight / 2) {
            amberPos[i * 3 + 1] = -boxHeight / 2;
            amberPos[i * 3] = (Math.random() - 0.5) * boxWidth; // randomize X on reset to prevent patterns
          }

          // Blue descending (Y negative)
          bluePos[i * 3 + 1] -= blueVelocities[i];
          if (bluePos[i * 3 + 1] < -boxHeight / 2) {
            bluePos[i * 3 + 1] = boxHeight / 2;
            bluePos[i * 3] = (Math.random() - 0.5) * boxWidth; // randomize X on reset
          }
        }

        amberGeometry.attributes.position.needsUpdate = true;
        blueGeometry.attributes.position.needsUpdate = true;
      }

      // 2. Parallax Camera motion (subtle, 2-3 degrees max)
      // We smooth mouse coordinates with a lerp
      if (!prefersReducedMotion) {
        mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.05;
        mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.05;

        // Subtle offset on camera position
        // Z moves slightly to create 3D shift, X and Y tilt camera slightly
        camera.position.x = mouseRef.current.x * 2.5;
        camera.position.y = mouseRef.current.y * 2.0;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup Resources
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      
      // Dispose Three.js objects to avoid memory leaks
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      
      amberGeometry.dispose();
      blueGeometry.dispose();
      amberMaterial.dispose();
      blueMaterial.dispose();
      amberTexture.dispose();
      blueTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
}
