"use client";

import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Cpu, BrainCircuit, Zap, Server, Check, ArrowRight, Code2, Sparkles, Shield, TrendingUp } from "lucide-react";

export default function AudioTensorPage() {
    const features = [
        "GPU-accelerated neural compute",
        "Sub-300ms end-to-end latency",
        "Multi-model AI orchestration",
        "Enterprise-grade scalability",
        "Real-time optimization",
        "Custom model fine-tuning"
    ];

    const technologies = [
        {
            icon: <BrainCircuit className="w-6 h-6" />,
            title: "NVIDIA NeMo Framework",
            subtitle: "The AI Model Factory",
            description: "Build, train, and deploy custom LLMs, ASR, and TTS models with enterprise-grade fine-tuning and LoRA adapters.",
            badge: "Model Creation"
        },
        {
            icon: <Zap className="w-6 h-6" />,
            title: "NVIDIA Riva",
            subtitle: "Real-Time Speech Engine",
            description: "GPU-accelerated service for live Speech-to-Text and Text-to-Speech with ultra-low latency.",
            badge: "Speech I/O"
        },
        {
            icon: <Cpu className="w-6 h-6" />,
            title: "NVIDIA TensorRT",
            subtitle: "Performance Engine",
            description: "Accelerate inference speed. Essential for achieving sub-300ms latency in production.",
            badge: "Optimization"
        },
        {
            icon: <Server className="w-6 h-6" />,
            title: "NVIDIA Triton Inference Server",
            subtitle: "Unified Deployment",
            description: "Enterprise serving for complex multi-model pipelines with auto-scaling and dynamic batching.",
            badge: "Production Serving"
        }
    ];

    const capabilities = [
        {
            icon: <Sparkles className="w-6 h-6" />,
            title: "Unified Pipeline",
            description: "Transcription, analysis, and synthesis in a single orchestrated AI pipeline"
        },
        {
            icon: <Shield className="w-6 h-6" />,
            title: "Enterprise Security",
            description: "On-premise deployment, data privacy controls, and compliance certifications"
        },
        {
            icon: <TrendingUp className="w-6 h-6" />,
            title: "Scale to Billions",
            description: "Handle billions of audio minutes and thousands of concurrent users"
        }
    ];

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-32 bg-[#020202] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.05),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-6 relative z-10">
                    <div className="max-w-4xl mx-auto text-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-8">
                            <Cpu className="w-3 h-3" />
                            Enterprise AI Platform
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                            AudioTensor <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Neural Compute</span>
                        </h1>

                        <p className="text-xl text-gray-400 mb-12 font-light leading-relaxed max-w-3xl mx-auto">
                            Enterprise-grade AI platform built on NVIDIA's most advanced SDKs. Unified architecture for speech intelligence, voice agents, and real-time audio processing with GPU-accelerated performance.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                            <a
                                href="https://app.soundtekai.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all duration-300 items-center justify-center gap-2"
                            >
                                Try AudioTensor
                                <ArrowRight className="w-5 h-5" />
                            </a>
                            <a
                                href="/docs"
                                className="inline-flex px-8 py-4 bg-white/5 text-white font-bold rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-300 items-center justify-center gap-2"
                            >
                                <Code2 className="w-4 h-4" />
                                Documentation
                            </a>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                            {features.map((feature, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                    <Check className="w-4 h-4 text-[#00c6ff] flex-shrink-0" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* NVIDIA Technology Stack */}
            <section className="py-24 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <h2 className="text-4xl font-bold text-white text-center mb-6">
                        Powered by NVIDIA AI Infrastructure
                    </h2>
                    <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
                        AudioTensor is built on the latest NVIDIA SDKs, engineered for production-grade performance and enterprise reliability.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {technologies.map((tech, idx) => (
                            <div
                                key={idx}
                                className="group p-8 bg-[#050508] border border-white/10 rounded-2xl hover:border-[#00c6ff] transition-all duration-300 hover:shadow-lg hover:shadow-[#00c6ff]/10 transform-gpu hover:-translate-y-1"
                            >
                                <div className="flex items-start gap-6">
                                    <div className="w-12 h-12 rounded-lg bg-[#00c6ff]/10 border border-[#00c6ff]/20 flex items-center justify-center text-[#00c6ff] flex-shrink-0 transition-colors duration-300 group-hover:bg-[#00c6ff]/20">
                                        {tech.icon}
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-white mb-2">{tech.title}</h3>
                                        <p className="text-sm text-[#00c6ff] font-medium mb-4">{tech.subtitle}</p>
                                        <p className="text-gray-400 mb-4 leading-relaxed">{tech.description}</p>
                                        <div className="inline-block px-3 py-1 bg-[#00c6ff]/10 border border-[#00c6ff]/20 rounded-full text-xs text-[#00c6ff]">
                                            {tech.badge}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Example */}
            <section className="py-12 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <div className="p-8 bg-[#050508] border border-white/10 rounded-2xl">
                            <div className="flex items-center gap-2 text-xs text-gray-500 font-mono mb-4">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                                </div>
                                <span>example.js</span>
                            </div>

                            <pre className="text-sm text-gray-300 font-mono overflow-x-auto">
{`// Transcribe audio with AudioTensor (example)
const res = await fetch('https://api.soundtekai.com/v1/audiotensor/transcribe', {
  method: 'POST',
  headers: { 'Authorization': 'Bearer ' + process.env.API_KEY },
  body: audioBlob
});

const json = await res.json();
console.log(json.transcript);`}
                            </pre>
                        </div>

                        <div className="p-8 bg-gradient-to-br from-[#0A0A0A] to-[#050508] border border-white/10 rounded-2xl">
                            <h3 className="text-lg font-bold text-white mb-4">Quick Specs</h3>
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="p-4 bg-[#0A0A0A] rounded-lg border border-white/5 text-center">
                                    <div className="text-2xl font-bold text-[#00c6ff]">300ms</div>
                                    <div className="text-xs text-gray-400">Latency</div>
                                </div>
                                <div className="p-4 bg-[#0A0A0A] rounded-lg border border-white/5 text-center">
                                    <div className="text-2xl font-bold text-[#00c6ff]">100+</div>
                                    <div className="text-xs text-gray-400">Languages</div>
                                </div>
                                <div className="p-4 bg-[#0A0A0A] rounded-lg border border-white/5 text-center">
                                    <div className="text-2xl font-bold text-[#00c6ff]">99%+</div>
                                    <div className="text-xs text-gray-400">Accuracy</div>
                                </div>
                                <div className="p-4 bg-[#0A0A0A] rounded-lg border border-white/5 text-center">
                                    <div className="text-2xl font-bold text-[#00c6ff]">∞</div>
                                    <div className="text-xs text-gray-400">Scale</div>
                                </div>
                            </div>
                            <a href="https://app.soundtekai.com/" className="inline-block px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all">Try Free</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Capabilities */}
            <section className="py-24 bg-[#0A0A0A] border-y border-white/5">
                <div className="container mx-auto max-w-7xl px-6">
                    <h2 className="text-4xl font-bold text-white text-center mb-16">
                        Key Capabilities
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {capabilities.map((cap, idx) => (
                            <div
                                key={idx}
                                className="p-8 bg-[#050508] border border-white/10 rounded-2xl hover:border-[#00c6ff] transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-lg bg-[#00c6ff]/10 border border-[#00c6ff]/20 flex items-center justify-center mb-6 text-[#00c6ff]">
                                    {cap.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{cap.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{cap.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="py-24 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <h2 className="text-4xl font-bold text-white text-center mb-16">
                        Built for Production
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: "Voice Agents",
                                description: "Conversational AI with context awareness, sentiment analysis, and intelligent routing"
                            },
                            {
                                title: "Speech Analysis",
                                description: "Transcription, sentiment detection, entity extraction, and conversation summarization"
                            },
                            {
                                title: "Voice Synthesis",
                                description: "Natural-sounding speech generation in 100+ languages with custom voice training"
                            },
                            {
                                title: "Enterprise Integration",
                                description: "On-premise deployment with compliance controls for regulated industries"
                            }
                        ].map((useCase, idx) => (
                            <div key={idx} className="p-8 bg-[#050508] border border-white/10 rounded-2xl hover:border-[#00c6ff] transition-all duration-300">
                                <h3 className="text-xl font-bold text-white mb-3">{useCase.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{useCase.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Performance */}
            <section className="py-24 bg-[#0A0A0A] border-t border-white/5">
                <div className="container mx-auto max-w-7xl px-6">
                    <h2 className="text-4xl font-bold text-white text-center mb-16">
                        Performance Metrics
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                        {[
                            { metric: "<300ms", label: "Latency" },
                            { metric: "100+", label: "Languages" },
                            { metric: "99%+", label: "Accuracy" },
                        ].map((item, idx) => (
                            <div key={idx} className="text-center p-8 bg-[#050508] border border-white/10 rounded-2xl hover:border-[#00c6ff] transition-all duration-300">
                                <div className="text-3xl md:text-4xl font-bold text-[#00c6ff] mb-2">{item.metric}</div>
                                <div className="text-sm text-gray-400">{item.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-[#020202]">
                <div className="container mx-auto max-w-4xl px-6 text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Ready to Build with AudioTensor?
                    </h2>
                    <p className="text-xl text-gray-400 mb-12">
                        Start building intelligent voice applications today with enterprise-grade GPU acceleration.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="https://app.soundtekai.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            Get Started
                            <ArrowRight className="w-5 h-5" />
                        </a>
                        <a
                            href="/"
                            className="px-8 py-4 bg-white/5 text-white font-bold rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            Back to Home
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
