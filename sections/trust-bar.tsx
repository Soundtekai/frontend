"use client";

import React from 'react';
import { motion } from 'framer-motion';


const logos = [
  { name: "NovaVoice", src: "/16.png", alt: "NovaVoice" },
  { name: "EchoLogic", src: "/17.png", alt: "EchoLogic" },
  { name: "WaveMinds", src: "/18.png", alt: "WaveMinds" },
  { name: "SonicPulse", src: "/19.png", alt: "SonicPulse" },
  { name: "NeuralSpeech", src: "/20.png", alt: "NeuralSpeech" },
  { name: "VocalStream", src: "/21.png", alt: "VocalStream" },
  { name: "SynthCore", src: "/22.png", alt: "SynthCore" },
  { name: "AudioFlow", src: "/23.png", alt: "AudioFlow" },
  { name: "SpeakEasy", src: "/24.png", alt: "SpeakEasy" },
];

const LogoItem = ({ logo }: { logo: typeof logos[0] }) => (
  <div className="flex items-center justify-center gap-3 group cursor-pointer mx-8 md:mx-12 opacity-50 hover:opacity-100 transition-opacity duration-300">
    <img
      src={logo.src}
      alt={logo.alt}
      className="h-8 md:h-10 w-auto object-contain transition-all duration-300 grayscale group-hover:grayscale-0"
    />
    <span className="text-base md:text-lg font-bold text-gray-400 group-hover:text-white transition-colors tracking-tight">
      {logo.name}
    </span>
  </div>
);

const TrustBar = () => {
  return (
    <section className="relative w-full bg-[#020202] py-8 lg:py-12 border-b border-white/5 overflow-hidden">

      <p className="text-center text-[10px] md:text-sm font-medium text-gray-600 uppercase tracking-widest mb-8 px-4">
        Trusted by next-generation voice innovators
      </p>

      <div className="relative flex overflow-hidden">

        {/* Gradient Masks */}
        <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-[#020202] to-transparent z-10" />
        <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-[#020202] to-transparent z-10" />

        {/* Marquee Track */}
        <motion.div
          className="flex min-w-full shrink-0"
          animate={{ x: "-100%" }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...logos, ...logos].map((logo, i) => (
            <LogoItem key={i} logo={logo} />
          ))}
        </motion.div>

        <motion.div
          className="flex min-w-full shrink-0"
          animate={{ x: "-100%" }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...logos, ...logos].map((logo, i) => (
            <LogoItem key={i + 20} logo={logo} />
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default TrustBar;