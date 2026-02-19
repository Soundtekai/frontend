import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Volume2, Globe, Sparkles, Check, ArrowRight, Code2 } from "lucide-react";

export default function TextToSpeechPage() {
    const features = [
        "Natural-sounding voices in 40+ languages",
        "Real-time streaming synthesis",
        "Custom voice cloning available",
        "SSML support for fine control",
        "Multiple voice styles & emotions",
        "Low latency (<300ms)"
    ];

    const voices = [
        { name: "Nova", language: "English (US)", style: "Professional" },
        { name: "Aria", language: "English (UK)", style: "Conversational" },
        { name: "Mateo", language: "Spanish", style: "Warm" },
        { name: "Yuki", language: "Japanese", style: "Friendly" }
    ];

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-32 bg-[#020202] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.05),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-8">
                                <Volume2 className="w-3 h-3" />
                                Text-to-Speech API
                            </div>

                            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                                Lifelike <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Voice</span> Synthesis
                            </h1>

                            <p className="text-xl text-gray-400 mb-8 font-light leading-relaxed">
                                Generate natural-sounding speech from text in real-time. Perfect for voice assistants, audiobooks, and accessibility.
                            </p>

                            <div className="space-y-3 mb-8">
                                {features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3 text-gray-300">
                                        <Check className="w-5 h-5 text-[#00c6ff] flex-shrink-0" />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href="https://app.soundtekai.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    Try Free
                                    <ArrowRight className="w-4 h-4" />
                                </a>
                                <a
                                    href="/docs"
                                    className="px-8 py-4 bg-white/5 text-white font-bold rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    <Code2 className="w-4 h-4" />
                                    View Docs
                                </a>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="p-8 bg-[#050508] border border-white/10 rounded-2xl">
                                <h3 className="text-lg font-bold text-white mb-6">Available Voices</h3>
                                <div className="space-y-4">
                                    {voices.map((voice, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 bg-[#0A0A0A] border border-white/5 rounded-lg hover:border-[#00c6ff]/30 transition-all">
                                            <div>
                                                <div className="text-white font-semibold">{voice.name}</div>
                                                <div className="text-sm text-gray-400">{voice.language}</div>
                                            </div>
                                            <div className="px-3 py-1 bg-[#00c6ff]/10 border border-[#00c6ff]/20 rounded-full text-xs text-[#00c6ff]">
                                                {voice.style}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className="relative py-24 bg-[#020202]">
                <div className="container mx-auto max-w-4xl px-6">
                    <div className="p-12 bg-gradient-to-br from-[#0A0A0A] to-[#050508] border border-white/10 rounded-3xl text-center">
                        <h2 className="text-4xl font-bold text-white mb-4">
                            Simple Pricing
                        </h2>
                        <div className="text-5xl font-bold text-[#00c6ff] mb-2">$0.015</div>
                        <p className="text-gray-400 mb-8">per 1,000 characters</p>
                        <a href="https://app.soundtekai.com/" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all duration-300">
                            Try Free
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
