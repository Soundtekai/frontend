import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { BrainCircuit, MessageSquare, Zap, Check, ArrowRight, Sparkles } from "lucide-react";

export default function VoiceAgentsPage() {
    const features = [
        "Natural conversational flow",
        "Multi-turn dialogue management",
        "Context-aware responses",
        "Interrupt handling & barge-in",
        "Real-time sentiment analysis",
        "Custom function calling"
    ];

    const capabilities = [
        {
            icon: <MessageSquare className="w-6 h-6" />,
            title: "Conversational AI",
            description: "Build agents that understand context and maintain natural conversations"
        },
        {
            icon: <Zap className="w-6 h-6" />,
            title: "Low Latency",
            description: "Sub-second response times for real-time voice interactions"
        },
        {
            icon: <BrainCircuit className="w-6 h-6" />,
            title: "Smart Routing",
            description: "Intelligent call routing based on intent and sentiment"
        },
        {
            icon: <Sparkles className="w-6 h-6" />,
            title: "Personalization",
            description: "Adapt responses based on user history and preferences"
        }
    ];

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-32 bg-[#020202] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.05),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-6 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-8">
                            <BrainCircuit className="w-3 h-3" />
                            Voice Agents • New
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                            Build Intelligent <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Voice Agents</span>
                        </h1>

                        <p className="text-xl text-gray-400 mb-12 font-light leading-relaxed max-w-3xl mx-auto">
                            Create conversational AI agents that can handle complex dialogues, understand context, and provide human-like interactions.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                            <a
                                href="https://app.soundtekai.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all duration-300 items-center justify-center gap-2"
                            >
                                Try Free
                                <ArrowRight className="w-4 h-4" />
                            </a>
                            <a
                                href="/docs"
                                className="inline-flex px-8 py-4 bg-white/5 text-white font-bold rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-300 items-center justify-center gap-2"
                            >
                                View Docs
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

            {/* Capabilities */}
            <section className="relative py-24 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <h2 className="text-4xl font-bold text-white text-center mb-16">
                        Key Capabilities
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {capabilities.map((capability, idx) => (
                            <div
                                key={idx}
                                className="p-8 bg-[#050508] border border-white/10 rounded-2xl hover:border-[#00c6ff] transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-lg bg-[#00c6ff]/10 border border-[#00c6ff]/20 flex items-center justify-center mb-6 text-[#00c6ff] group-hover:bg-[#00c6ff]/20 transition-all">
                                    {capability.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{capability.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{capability.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
