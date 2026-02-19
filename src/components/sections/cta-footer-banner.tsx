"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, Zap, CheckCircle2, Shield, Code2 } from 'lucide-react';

export default function CtaFooterBanner() {
  return (
    <section className="relative w-full py-16 lg:py-24 bg-[#020202] overflow-hidden">

      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00c6ff]/5 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#050508] border border-white/10 shadow-2xl">

          {/* Glass Overlay & Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-100%] animate-shimmer pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-0 p-8 md:p-12 lg:p-16 relative">

            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-8">

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="self-start mb-4"
              >
                <img
                  src="/start building today.png"
                  alt="Start Building Today"
                  className="h-8 w-auto opacity-90 transition-opacity"
                />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1]"
              >
                Unlock Neural Voice Intelligence with a{' '}
                <span className="relative whitespace-nowrap">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">
                    Single API Call
                  </span>
                  <div className="absolute bottom-2 left-0 w-full h-3 bg-[#00c6ff]/20 -skew-x-12 -z-0" />
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-gray-400 max-w-xl font-light leading-relaxed"
              >
                Experience the full power of neural compute for transcription, synthesis, and voice agents with SoundTekAI – AudioTensor™.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <a
                  href="https://app.soundtekai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center h-14 px-8 text-base font-bold text-black bg-[#00c6ff] rounded-xl overflow-hidden transition-transform duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,198,255,0.4)]"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <span className="relative flex items-center gap-2">
                    Launch Now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>

                <a
                  href="/playground"
                  className="group inline-flex items-center justify-center h-14 px-8 text-base font-bold text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-[#00c6ff]/50 transition-all duration-300"
                >
                  <span className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-gray-400 group-hover:text-[#00c6ff] transition-colors" />
                    Learn More
                  </span>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap items-center gap-6 pt-4 text-xs font-medium text-gray-500"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00c6ff]" />
                  No Credit Card Required
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#00c6ff]" />
                  Free $200 Credits
                </div>
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#00c6ff]" />
                  Deploy in Minutes
                </div>
              </motion.div>
            </div>

            {/* Right Visual Column - Code Terminal */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 w-full max-w-md perspective-1000"
              >
                {/* 3D Tilt Wrapper */}
                <div className="relative group transform rotate-y-[-5deg] hover:rotate-y-0 transition-transform duration-700 ease-out preserve-3d">

                  {/* Glow Backdrop */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#00c6ff] to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

                  {/* Terminal Window */}
                  <div className="relative bg-[#0A0A0A] border border-white/10 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl">

                    {/* Terminal Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                      </div>
                      <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">bash</div>
                    </div>

                    {/* Terminal Content */}
                    <div className="p-6 font-mono text-sm overflow-hidden">
                      <div className="text-gray-400 mb-2">$ curl https://api.soundtek.ai/v1/listen \</div>
                      <div className="pl-4 text-gray-500 mb-2">
                        -H <span className="text-[#00c6ff]">'Authorization: Token YOUR_KEY'</span> \
                      </div>
                      <div className="pl-4 text-gray-500 mb-2">
                        -H <span className="text-purple-400">'Content-Type: application/json'</span> \
                      </div>
                      <div className="pl-4 text-gray-500 mb-4">
                        -d <span className="text-yellow-100">'{'{ "url": "https://audio.url/sample" }'}'</span>
                      </div>
                      <div className="text-gray-400 animate-pulse">$ <span className="w-2 h-4 bg-[#00c6ff/20] inline-block align-middle ml-1">_</span></div>

                      {/* Success Badge Overlay */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1, duration: 0.4 }}
                        className="absolute bottom-6 right-6 px-3 py-1 bg-green-500/20 border border-green-500/40 rounded text-green-400 text-xs font-bold shadow-lg backdrop-blur-md flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        200 OK
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}