"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, BarChart3, Fingerprint, Users, ArrowRight, CheckCircle2, Lock, Server } from 'lucide-react';

const SolutionsScale = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const features = [
    {
      id: "security",
      title: "Enterprise Security",
      description: "SOC 2 Type II, HIPAA, and GDPR compliant. Your data never leaves our secure enclave.",
      icon: <ShieldCheck className="w-6 h-6" />,
      color: "#00c6ff",
      stats: ["End-to-End Encrypted", "Private Cloud"]
    },
    {
      id: "scale",
      title: "Infinite Scalability",
      description: "Process billions of audio minutes with auto-scaling GPU clusters. No concurrency limits.",
      icon: <BarChart3 className="w-6 h-6" />,
      color: "#00c6ff",
      stats: ["Auto-Scaling", "Global Edge"]
    },
    {
      id: "custom",
      title: "Custom Models",
      description: "Fine-tune models on your proprietary data for industry-leading accuracy (98%+).",
      icon: <Fingerprint className="w-6 h-6" />,
      color: "#00c6ff",
      stats: ["LoRA Adapters", "Full Fine-Tuning"]
    },
    {
      id: "support",
      title: "Dedicated Support",
      description: "24/7 engineering support and dedicated slack channels for enterprise partners.",
      icon: <Users className="w-6 h-6" />,
      color: "#00c6ff",
      stats: ["SLA Guarantees", "Solution Arch"]
    }
  ];

  return (
    <section className="relative py-16 lg:py-32 bg-[#020202] overflow-hidden">

      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(0,198,255,0.05),transparent_50%)] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

          {/* Left Narrative */}
          <div className="lg:w-1/3 pt-8 sticky top-32">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="h-px w-8 bg-[#00c6ff]" />
                <span className="text-[#00c6ff] font-mono text-xs uppercase tracking-widest">Enterprise Ready</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Scale without <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Limits.</span>
              </h2>

              <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
                SoundTekAI is built for mission-critical applications. We provide the infrastructure, security, and support needed to deploy Voice AI at a global scale.
              </p>

              <div className="flex flex-col gap-4">
                {[
                  "99.999% Uptime SLA",
                  "On-Premise Deployment Options",
                  "Dedicated Instance Isolation"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-[#00c6ff]" />
                    {item}
                  </div>
                ))}
              </div>

              <a href="/enterprise" className="group flex items-center gap-2 text-white font-semibold mt-10">
                <span className="border-b border-white/20 group-hover:border-[#00c6ff] transition-colors pb-0.5">View Enterprise Solutions</span>
                <ArrowRight className="w-4 h-4 text-[#00c6ff] group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Right Holographic Grid */}
          <div className="lg:w-2/3 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, idx) => {
                const isHovered = hoveredCard === feature.id;

                return (
                  <motion.div
                    key={feature.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    onMouseEnter={() => setHoveredCard(feature.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className="group relative p-8 bg-[#050508] border border-white/10 rounded-2xl overflow-hidden cursor-pointer"
                  >
                    {/* Hover Border Glow */}
                    <div className={`absolute inset-0 border-2 transition-colors duration-500 rounded-2xl pointer-events-none
                            ${isHovered ? `border-[${feature.color}]` : 'border-transparent'}
                        `} style={{ borderColor: isHovered ? feature.color : 'transparent' }} />

                    {/* Scanner Effect */}
                    {isHovered && (
                      <motion.div
                        initial={{ top: "-10%" }}
                        animate={{ top: "110%" }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 w-full h-[20%] bg-gradient-to-b from-transparent via-[rgba(255,255,255,0.05)] to-transparent pointer-events-none z-0"
                        style={{ background: `linear-gradient(to bottom, transparent, ${feature.color}33, transparent)` }} // 33 is approx 20% hex opacity
                      />
                    )}

                    <div className="relative z-10 h-full flex flex-col">

                      {/* Icon Box */}
                      <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner transition-colors duration-300 group-hover:bg-white/10">
                        <div className={`transition-colors duration-300 ${isHovered ? 'text-white' : 'text-gray-400'}`} style={{ color: isHovered ? feature.color : undefined }}>
                          {feature.icon}
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00c6ff] transition-colors">{feature.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                        {feature.description}
                      </p>

                      <div className="mt-auto">
                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {feature.stats.map((stat, i) => (
                            <span key={i} className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[10px] uppercase font-mono text-gray-400 group-hover:border-white/10 transition-colors">
                              {stat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SolutionsScale;