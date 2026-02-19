"use client";

import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { BrainCircuit, Check, ArrowRight } from "lucide-react";

export default function IntelligencePage() {
    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            <section className="relative py-32 bg-[#020202] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.1),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-6 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#8b5cf6] mb-8">
                        <BrainCircuit className="w-3 h-3" />
                        Audio Intelligence
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                        Understand More Than <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-purple-400">Just Words</span>
                    </h1>

                    <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed mb-12">
                        Extract rich insights like sentiment, topics, entities, and summarization from every conversation.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="https://app.soundtekai.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex px-8 py-4 bg-[#8b5cf6] text-white font-bold rounded-lg hover:bg-white hover:text-black transition-all items-center justify-center gap-2"
                        >
                            Try Free
                            <ArrowRight className="w-5 h-5" />
                        </a>
                        <a
                            href="/docs"
                            className="inline-flex px-8 py-4 bg-white/5 text-white font-bold rounded-lg border border-white/10 hover:bg-white/10 transition-all items-center justify-center gap-2"
                        >
                            View Docs
                        </a>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-[#0A0A0A] border-y border-white/5">
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {[
                            { title: "Sentiment Analysis", desc: "Detect positive, negative, or neutral tones instantly." },
                            { title: "Topic Detection", desc: "Identify key subjects discussed in calls automatically." },
                            { title: "Entity Extraction", desc: "Extract names, dates, locations, and more." }
                        ].map((feat, idx) => (
                            <div key={idx} className="p-8 bg-white/5 rounded-2xl border border-white/5 hover:border-[#8b5cf6]/30 transition-colors">
                                <h3 className="text-2xl font-bold text-white mb-4">{feat.title}</h3>
                                <p className="text-gray-400">{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
