"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const ParticleWave = () => {
  const count = 2000;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100;
      const factor = 20 + Math.random() * 100;
      const speed = 0.01 + Math.random() / 200;
      const xFactor = -50 + Math.random() * 100;
      const yFactor = -50 + Math.random() * 100;
      const zFactor = -50 + Math.random() * 100;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;

    const t = state.clock.getElapsedTime();

    particles.forEach((particle, i) => {
      let { factor, speed, xFactor, yFactor, zFactor } = particle;

      // Calculate wave position
      // A massive undulating field of sound
      const x = (i % 50 - 25) * 1.5; // Spread width
      const z = (Math.floor(i / 50) - 20) * 1.5; // Spread depth

      const y = Math.sin(t * 0.5 + x * 0.2) * Math.cos(t * 0.3 + z * 0.2) * 5
        + Math.sin(t * 1 + x * 0.5) * 2;

      dummy.position.set(x, y - 10, z - 10); // Shift down

      const scale = (Math.sin(t * 2 + x) + 2) * 0.15;
      dummy.scale.set(scale, scale, scale);

      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial color="#00c6ff" transparent opacity={0.6} />
    </instancedMesh>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section
      id="homepage-hero-v2"
      className="relative w-full min-h-[90vh] overflow-hidden bg-[#000510] flex items-center justify-center border-b border-white/5"
    >
      {/* 1. Deep Gradient Background - Fills the void */}
      <div className="absolute inset-0 z-0 bg-[#000510]" />

      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-screen"
        >
          <source src="/hero-background.mp4" type="video/mp4" />
        </video>
        {/* Overlay to ensure readability and blend with the theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#000510] via-transparent to-[#000510] opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,198,255,0.1),transparent_70%)]" />
      </div>

      {/* 2. Particle Wave Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 20, 30], fov: 45 }}>
          {/* <ambientLight intensity={1} /> */}
          <fog attach="fog" args={['#000510', 20, 70]} />

          <ParticleWave />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.2}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </div>

      {/* 3. Vignette Overlay */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000510_100%)] pointer-events-none" />

      {/* Main Content Layer */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 sm:px-8 sm:pt-18 lg:pt-24 pb-6 sm:pb-8 lg:pb-10 pointer-events-none">

        {/* Pointer Events Auto for Interactive Elements */}
        <div className="mx-auto flex w-full flex-col items-center gap-8 text-center sm:gap-8 md:max-w-5xl lg:max-w-7xl lg:gap-8 pointer-events-auto">

          {/* New "Vercel-style" Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-200 hover:bg-blue-500/20 transition-colors cursor-pointer backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            v2.0 is now live: Multilingual Speech Support
          </motion.div>

          {/* Headline */}
          <div className="flex flex-col gap-6 items-center text-center w-full mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            <h1 className="text-4xl leading-[1.1] font-bold sm:text-6xl lg:text-7xl tracking-tight">
              <span className="block text-white">The Future of Voice AI is Powered by</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-gray-500">
                SoundTekAI – AudioTensor™
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-gray-500">
                Neural Compute
              </span>
            </h1>

            {/* Sub-text */}
            <div className="max-w-[850px]">
              <p className="text-lg sm:text-xl leading-relaxed text-blue-100/60 transition-all">
                Built with high-precision, neural-powered APIs for speech-to-text, text-to-speech, and autonomous voice agents, engineered for scalable, GPU-accelerated performance.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row w-full items-center justify-center gap-4 px-4 sm:px-0">
              {/* Primary Button */}
              <a
                className="group relative h-12 w-full sm:w-auto sm:min-w-[160px] overflow-hidden rounded-md bg-white px-8 text-[15px] font-bold text-black transition-all duration-300 flex items-center justify-center hover:bg-gray-200"
                href="https://app.soundtekai.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="relative z-10">Get Started</span>
              </a>

              {/* Secondary Button */}
              <a
                className="group relative h-12 w-full sm:w-auto sm:min-w-[160px] flex items-center justify-center px-8 text-[15px] font-bold text-white transition-all duration-300 rounded-md border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10"
                href="/docs"
              >
                <span className="relative z-10">Read Documentation</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;