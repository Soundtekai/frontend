"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Integrating AudioTensor™ improved transcription accuracy and response times, handling large datasets effortlessly with GPU-backed infrastructure for our voice AI platform.",
    author: "Aly Cabral",
    role: "VP, Developer GTM",
    company: "Cloudflare",
    color: "#00c6ff",
    rating: 5,
    image: "/testimonial.png"
  },
  {
    quote: "Scaling global call-center AI became possible with AudioTensor™, delivering real-time TTS and STT reliably across all user interactions.",
    author: "Brooke Hopkins",
    role: "CEO",
    company: "Coval",
    color: "#00c6ff",
    rating: 5,
    image: "/testimonial (2).png"
  },
  {
    quote: "Deploying neural voice models was simplified; AudioTensor™ unified pipelines and provided dedicated instance isolation for secure enterprise-grade deployment.",
    author: "Craig Akal",
    role: "Co-founder",
    company: "Elerian AI",
    color: "#00c6ff",
    rating: 5,
    image: "/testimonial (3).png"
  },
  {
    quote: "Complex LLM orchestration and voice pipelines now run simultaneously, reducing development time significantly with GPU acceleration and stable infrastructure.",
    author: "Ajeet Grewal",
    role: "Head of Voice Engineering",
    company: "Sierra",
    color: "#00c6ff",
    rating: 5,
    image: "/testimonial (4).png"
  },
  {
    quote: "Launching multi-lingual voice agents at scale became seamless; latency is minimal, and the platform provides rock-solid AI infrastructure.",
    author: "Max Lu",
    role: "Head of Research",
    company: "Decagon",
    color: "#00c6ff",
    rating: 5,
    image: "/testimonial (5).png"
  },
  {
    quote: "From prototype to enterprise deployment, AudioTensor™ supplies neural compute, stability, and scalability, becoming a core part of our AI workflow.",
    author: "Sarah Chen",
    role: "CTO",
    company: "Vapi",
    color: "#00c6ff",
    rating: 5,
    image: "/testimonial (6).png"
  }
];

export default function Testimonials() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-16 lg:py-32 bg-[#020202] overflow-hidden">

      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.03),transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400 mb-6"
          >
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            Voice AI Built for Builders, Backed by Results
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6"
          >
            Voice AI Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Builders.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto font-light"
          >
            Join the thousands of developers and enterprises powering the next generation of Voice AI.
          </motion.p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => {
            const isHovered = hoveredIndex === i;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative p-8 bg-[#050508] border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300 cursor-pointer"
              >
                {/* Accent Border Glow */}
                <div
                  className={`absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none blur-xl
                    ${isHovered ? 'opacity-20' : 'opacity-0'}`}
                  style={{ background: `radial-gradient(circle at 50% 0%, ${t.color}, transparent 70%)` }}
                />

                {/* Quote Icon */}
                <div className="relative mb-6">
                  <Quote
                    className="w-8 h-8 opacity-30 transition-all duration-300 group-hover:opacity-60"
                    style={{ color: t.color }}
                  />
                </div>

                {/* Quote Text */}
                <p className="text-base text-gray-300 mb-6 leading-relaxed group-hover:text-white transition-colors">
                  "{t.quote}"
                </p>

                {/* Rating Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                  <div
                    className="w-12 h-12 rounded-full overflow-hidden border-2 transition-colors duration-300"
                    style={{
                      borderColor: isHovered ? t.color : 'rgba(255,255,255,0.1)'
                    }}
                  >
                    <img
                      src={t.image}
                      alt={t.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.author}</div>
                    <div className="text-gray-500 text-xs">{t.role}, {t.company}</div>
                  </div>
                </div>

                {/* Hover Indicator Line */}
                <div
                  className="absolute bottom-0 left-0 h-1 transition-all duration-500 rounded-b-2xl"
                  style={{
                    width: isHovered ? '100%' : '0%',
                    background: `linear-gradient(to right, ${t.color}, transparent)`
                  }}
                />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}