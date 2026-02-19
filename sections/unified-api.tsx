"use client";

import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Copy, Terminal, Code2 } from 'lucide-react';
import { toast } from 'sonner';

const UnifiedAPI = () => {
  const [activeStage, setActiveStage] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const stages = [
    {
      id: 0,
      label: "Perception",
      icon: <MicIcon />,
      title: "It Listens.",
      description: "Ingest real-time audio streams with human-level accuracy. Handle interruptions, diverse accents, and background noise effortlessly.",
      codeHighlight: [2, 3, 4, 5],
      color: "#00c6ff"
    },
    {
      id: 1,
      label: "Cognition",
      icon: <CpuIcon />,
      title: "It Thinks.",
      description: "Orchestrate the leading LLMs (OpenAI, Anthropic, Meta) with context-aware prompts and sub-second latency.",
      codeHighlight: [7, 8, 9, 10, 11],
      color: "#a855f7"
    },
    {
      id: 2,
      label: "Expression",
      icon: <SpeakerIcon />,
      title: "It Speaks.",
      description: "Deliver responses with ultra-realistic, emotive voice synthesis that adapts to the conversation's tone.",
      codeHighlight: [13, 14, 15, 16],
      color: "#10b981"
    }
  ];

  const codeSnippet = `const agent = new VoiceAgent({
  // 1. Perception
  input: { 
    format: "pcm_16000",
    endpointing: true 
  },

  // 2. Cognition
  intelligence: {
    model: "nova-2",
    llm: "gpt-4-turbo",
    instructions: "Be helpful."
  },

  // 3. Expression
  output: { 
    voice: "aura-asteria",
    speed: 1.0 
  }
});`;

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippet);
    toast.success("Code copied to clipboard");
  };

  // Simple helper for demo purposes syntax highlighting
  const highlightSyntax = (line: string) => {
    return line
      .replace(/(const|new|return)/g, '<span class="text-[#c678dd]">$1</span>') // Purple for keywords
      .replace(/(VoiceAgent)/g, '<span class="text-[#e5c07b]">$1</span>') // Yellow for class
      .replace(/([a-zA-Z0-9_]+):/g, '<span class="text-[#e06c75]">$1</span>:') // Red/Pink for keys
      .replace(/"([^"]+)"/g, '<span class="text-[#98c379]">"$1"</span>') // Green for strings
      .replace(/(\/\/.*)/g, '<span class="text-[#5c6370] italic">$1</span>'); // Grey for comments
  };

  return (
    <section ref={containerRef} className="relative py-16 lg:py-32 bg-[#020202] overflow-hidden border-t border-white/5">

      {/* Background Aesthetic */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,198,255,0.05),transparent_50%)]" />
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">

        {/* Header */}
        <div className="mb-16 md:mb-24 relative px-4 sm:px-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-6"
          >
            <Code2 className="w-3 h-3" />
            Unified SDK
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6"
          >
            One Agent. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-700">Endless Audio Possibilities.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg sm:text-xl text-gray-500 max-w-2xl font-light"
          >
            Unify STT, TTS, and AI voice pipelines with AudioTensor™, built for developers and enterprises to handle heavy model training, real-time inference, and large-scale audio processing.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start">

          {/* Left: The Narrative Timeline */}
          <div className="flex flex-col gap-12 relative">
            {/* Timeline Track */}
            <div className="absolute left-[27px] top-4 bottom-4 w-px bg-white/10" />

            {/* Active Beam - Moves based on activeStage */}
            <motion.div
              className="absolute left-[27px] w-px bg-[#00c6ff] shadow-[0_0_10px_#00c6ff] z-10"
              animate={{
                top: activeStage === 0 ? '0%' : activeStage === 1 ? '33%' : '66%',
                height: '33%'
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />

            {stages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="relative pl-20 cursor-pointer group"
                  onMouseEnter={() => setActiveStage(idx)}
                >
                  {/* Icon Box */}
                  <div className={`absolute left-0 top-0 w-14 h-14 rounded-xl border flex items-center justify-center transition-all duration-500 z-20
                                        ${isActive
                      ? 'bg-black border-[#00c6ff] shadow-[0_0_30px_rgba(0,198,255,0.2)]'
                      : 'bg-[#0A0A0A] border-white/10 group-hover:border-white/20'}`}
                  >
                    <div className={`transition-colors duration-300 ${isActive ? 'text-[#00c6ff]' : 'text-gray-600'}`}>
                      {stage.icon}
                    </div>
                  </div>

                  <div className="flex flex-col items-start transition-all duration-500 pt-2">
                    <span className={`text-xs font-mono uppercase tracking-widest mb-2 transition-colors duration-300 flex items-center gap-2
                                            ${isActive ? 'text-[#00c6ff]' : 'text-gray-600'}`}>
                      <span>0{idx + 1}</span>
                      <span className="w-8 h-px bg-current opacity-30" />
                      {stage.label}
                    </span>
                    <h3 className={`text-3xl font-medium mb-3 transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-600'}`}>
                      {stage.title}
                    </h3>
                    <p className={`text-gray-500 leading-relaxed max-w-sm transition-all duration-500 ${isActive ? 'opacity-100 text-gray-400' : 'opacity-40'}`}>
                      {stage.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}

            {/* Visual Highlight for Stage 1 */}
            {activeStage === 1 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 relative rounded-2xl overflow-hidden border border-white/10 aspect-video lg:hidden"
              >
                <img
                  src="/unified sdk(it thinks).png"
                  alt="Unified SDK It Thinks"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </motion.div>
            )}
          </div>

          {/* Right: The Minimalist Code Block */}
          <motion.div
            style={{ y }}
            className="relative hidden lg:block"
          >
            <div className="sticky top-24">
              <div className="relative rounded-xl bg-[#050505] border border-white/10 p-1 shadow-2xl backdrop-blur-xl group/code">

                {/* Inner Border Gradient */}
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-50 pointer-events-none transition-opacity duration-500`} />

                <div className="relative bg-[#0A0A0A] rounded-lg overflow-hidden">
                  {/* Code Window Header */}
                  <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#0F0F10]">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
                      <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/30" />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
                      <Terminal className="w-3 h-3" />
                      <span>agent.config.ts</span>
                    </div>
                    <button onClick={copyCode} className="text-gray-600 hover:text-white transition-colors">
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* The Code */}
                  <div className="p-6 overflow-x-auto custom-scrollbar">
                    <pre className="font-mono text-sm leading-relaxed text-gray-400">
                      {codeSnippet.split('\n').map((line, i) => {
                        const isActiveLine = stages[activeStage].codeHighlight.includes(i);
                        return (
                          <div
                            key={i}
                            className={`relative pl-4 -ml-4 border-l-2 transition-all duration-300 flex
                                                            ${isActiveLine
                                ? `bg-white/5`
                                : 'border-transparent opacity-40'}`
                            }
                            style={{ borderColor: isActiveLine ? stages[activeStage].color : 'transparent' }}
                          >
                            <span className="text-gray-700 select-none mr-4 w-6 text-right text-xs opacity-50">{i + 1}</span>
                            <span dangerouslySetInnerHTML={{ __html: highlightSyntax(line) }} />
                          </div>
                        );
                      })}
                    </pre>
                  </div>

                  {/* Active Stage Glow in Code Window */}
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-700 blur-[60px] opacity-20 mix-blend-screen"
                    style={{
                      background: `radial-gradient(circle at 80% 80%, ${stages[activeStage].color}, transparent)`
                    }}
                  />
                </div>
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -right-4 -bottom-6 z-20"
              >
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#111] border border-white/10 shadow-xl backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-medium text-gray-300">Live Agent Ready</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#020202] to-transparent pointer-events-none" />
    </section>
  );
};

// SVG Icons
const MicIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="12" y1="19" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="8" y1="23" x2="16" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CpuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="9" y="9" width="6" height="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 1V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 1V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 20V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 20V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 9H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 14H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M1 9H4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M1 14H4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SpeakerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19.07 4.93C20.9447 6.80528 21.9979 9.34836 21.9979 12C21.9979 14.6516 20.9447 17.1947 19.07 19.07" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15.54 8.46C16.4774 9.39764 17.004 10.6692 17.004 12C17.004 13.3308 16.4774 14.6024 15.54 15.54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default UnifiedAPI;