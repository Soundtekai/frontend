"use client";

import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Code2, Globe, Cpu, Zap, ShieldCheck, Rocket } from 'lucide-react';

const JourneyCards = () => {
  return (
    <section className="relative py-16 lg:py-32 bg-[#020202] overflow-hidden" id="journey">

      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,198,255,0.03),transparent_70%)]" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">

        {/* Header */}
        <div className="mb-16 md:mb-24 flex flex-col items-start md:items-center md:text-center px-4 sm:px-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 mx-auto md:mx-0"
          >
            <img
              src="/Start Building.png"
              alt="Start Building"
              className="h-6 sm:h-8 w-auto opacity-80 hover:opacity-100 transition-opacity"
            />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6 w-full text-center md:text-left"
          >
            Route Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-400">Voice AI Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-gray-500 max-w-2xl font-light text-center md:text-left mx-auto md:mx-0"
          >
            Whether running a small pilot or a global voice AI deployment, AudioTensor™ delivers GPU-accelerated neural compute at any scale.
          </motion.p>
        </div>

        {/* 3D Tilt Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-1000">
          <TiltCard
            logo="/choose path(1).png"
            role="Builder"
            title="Integrate API"
            description="Get API keys and start building instantly with our SDKs. Zero config required."
            stats={["99.9% Uptime", "<300ms Latency"]}
            accentColor="#00c6ff"
            delay={0}
          />
          <TiltCard
            logo="/choose path(2).png"
            role="Enterprise"
            title="Scale Platform"
            description="Custom models, dedicated support, and SLA guarantees for high-volume needs."
            stats={["SOC2 Compliant", "24/7 Support"]}
            accentColor="#00c6ff"
            delay={0.1}
          />
          <TiltCard
            logo="/choose path(3).png"
            role="Researcher"
            title="Fine-Tune Models"
            description="Access raw model weights and advanced training infrastructure for custom domains."
            stats={["Custom Data", "Zero-Shot"]}
            accentColor="#00c6ff"
            delay={0.2}
          />
        </div>

      </div>
    </section>
  );
};

const TiltCard = ({ logo, role, title, description, stats, accentColor, delay }: any) => {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse Position for Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXVal = e.clientX - rect.left;
    const mouseYVal = e.clientY - rect.top;

    const xPct = mouseXVal / width - 0.5;
    const yPct = mouseYVal / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const rotateX = useMotionTemplate`${mouseY.get() * -20}deg`;
  const rotateY = useMotionTemplate`${mouseX.get() * 20}deg`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className="relative h-full bg-[#08080a] border border-white/10 rounded-2xl p-8 cursor-pointer group hover:border-white/20 transition-colors duration-300"
      >
        {/* Neon Glow on Hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 50%, ${accentColor}, transparent 70%)` }}
        />

        <div style={{ transform: "translateZ(50px)" }} className="relative z-10 flex flex-col h-full">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors overflow-hidden p-3">
              <img
                src={logo}
                alt={title}
                className="w-full h-full object-contain filter group-hover:brightness-110 transition-all"
              />
            </div>
            <span className="px-3 py-1 rounded-full border border-white/10 text-[10px] uppercase tracking-wider font-mono text-gray-400 bg-black/40 backdrop-blur-sm">
              {role}
            </span>
          </div>

          {/* Content */}
          <div className="mb-auto">
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#00c6ff] transition-colors duration-300">
              {title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {description}
            </p>
          </div>

          {/* Stats & Link */}
          <div className="space-y-6 pt-6 border-t border-white/5">
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat: string, i: number) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-500 font-mono">
                  <ShieldCheck className="w-3 h-3 text-gray-600" />
                  {stat}
                </div>
              ))}
            </div>


          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default JourneyCards;