"use client";

import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import Link from "next/link";
import { Code2, Terminal, ArrowRight, BookOpen, Github, Box, Cpu, Globe } from "lucide-react";

export default function SDKsPage() {
    const sdks = [
        {
            name: "Python",
            description: "Speech-to-text and audio intelligence for Python applications.",
            icon: <Terminal className="w-8 h-8 text-[#306998]" />,
            installCmd: "pip install deepgram-sdk",
            version: "v3.1.2",
            color: "from-blue-500 to-yellow-500"
        },
        {
            name: "Node.js",
            description: "Official Node.js client for server-side JavaScript/TypeScript.",
            icon: <Code2 className="w-8 h-8 text-[#68a063]" />,
            installCmd: "npm install @deepgram/sdk",
            version: "v3.2.0",
            color: "from-green-500 to-emerald-500"
        },
        {
            name: "Go",
            description: "High-performance Go client for scalable applications.",
            icon: <Cpu className="w-8 h-8 text-[#00add8]" />,
            installCmd: "go get github.com/deepgram/deepgram-go-sdk",
            version: "v1.0.1",
            color: "from-cyan-500 to-blue-500"
        },
        {
            name: ".NET",
            description: "Integrate Deepgram into your .NET and C# projects.",
            icon: <Box className="w-8 h-8 text-[#512bd4]" />,
            installCmd: "dotnet add package Deepgram",
            version: "v2.4.0",
            color: "from-purple-500 to-violet-500"
        },
        {
            name: "Rust",
            description: "Blazingly fast Rust client for safety and performance.",
            icon: <Cpu className="w-8 h-8 text-[#dea584]" />,
            installCmd: "cargo add deepgram",
            version: "v0.9.0",
            color: "from-orange-500 to-red-500"
        },
        {
            name: "REST API",
            description: "Connect from any language using our standard HTTP API.",
            icon: <Globe className="w-8 h-8 text-gray-400" />,
            installCmd: "curl https://api.deepgram.com",
            version: "v1",
            color: "from-gray-500 to-gray-700"
        }
    ];

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-24 bg-[#020202] overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.05),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-6 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-8">
                        <Terminal className="w-3 h-3" />
                        Developer Tools
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                        Build Faster with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Official SDKs</span>
                    </h1>

                    <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed mb-12">
                        Accelerate your development with our production-ready client libraries. Available for all major programming languages.
                    </p>
                </div>
            </section>

            {/* SDK Grid */}
            <section className="relative py-24 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sdks.map((sdk, idx) => (
                            <div key={idx} className="group relative bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 hover:border-[#00c6ff]/30 transition-all duration-300 overflow-hidden hover:-translate-y-1">
                                {/* Gradient Hover Effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${sdk.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-white">
                                            {sdk.icon}
                                        </div>
                                        <span className="px-3 py-1 bg-white/5 text-xs font-mono text-gray-400 rounded-full border border-white/5">
                                            {sdk.version}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-3">
                                        {sdk.name} SDK
                                    </h3>

                                    <p className="text-gray-400 text-sm mb-6 h-10">
                                        {sdk.description}
                                    </p>

                                    <div className="bg-black/50 border border-white/10 rounded-lg p-3 font-mono text-xs text-gray-300 mb-6 flex items-center justify-between group-hover:border-[#00c6ff]/30 transition-colors">
                                        <span className="truncate mr-2">$ {sdk.installCmd}</span>
                                        <button className="text-gray-500 hover:text-white transition-colors">
                                            <div className="w-4 h-4" /> {/* Copy icon placeholder */}
                                        </button>
                                    </div>


                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>



            <Footer />
        </div>
    );
}
