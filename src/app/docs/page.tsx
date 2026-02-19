import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { BookOpen, Code2, Rocket, Terminal, Check } from "lucide-react";

export default function DocsPage() {
    const sections = [
        {
            title: "Getting Started",
            items: [
                { name: "Quick Start", href: "/docs/quickstart" },
                { name: "Authentication", href: "#" },
                { name: "SDKs & Libraries", href: "#" },
                { name: "API Keys", href: "#" }
            ]
        },
        {
            title: "Products",
            items: [
                { name: "Speech-to-Text", href: "/products/speech-to-text" },
                { name: "Text-to-Speech", href: "/products/text-to-speech" },
                { name: "Voice Agents", href: "/products/voice-agents" },
                { name: "Intelligence", href: "#" }
            ]
        },
        {
            title: "Guides",
            items: [
                { name: "Real-time Streaming", href: "#" },
                { name: "Batch Processing", href: "#" },
                { name: "Custom Models", href: "#" },
                { name: "Best Practices", href: "#" }
            ]
        },
        {
            title: "Reference",
            items: [
                { name: "API Reference", href: "#" },
                { name: "Error Codes", href: "#" },
                { name: "Webhooks", href: "#" },
                { name: "Rate Limits", href: "#" }
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-32 bg-[#020202] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.05),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-6 relative z-10">
                    <div className="max-w-3xl mx-auto text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-8">
                            <BookOpen className="w-3 h-3" />
                            Documentation
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                            Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Documentation</span>
                        </h1>

                        <p className="text-xl text-gray-400 font-light leading-relaxed">
                            Everything you need to integrate SoundTekAI into your applications. Guides, references, and examples.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                        <a href="/docs/quickstart" className="p-6 bg-[#050508] border border-white/10 rounded-2xl hover:border-[#00c6ff] transition-all duration-300 group">
                            <Rocket className="w-8 h-8 text-[#00c6ff] mb-4" />
                            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#00c6ff] transition-colors">Quick Start</h3>
                            <p className="text-sm text-gray-400">Get up and running in 5 minutes</p>
                        </a>

                        <a href="#" className="p-6 bg-[#050508] border border-white/10 rounded-2xl hover:border-[#00c6ff] transition-all duration-300 group">
                            <Code2 className="w-8 h-8 text-[#00c6ff] mb-4" />
                            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#00c6ff] transition-colors">API Reference</h3>
                            <p className="text-sm text-gray-400">Complete API documentation</p>
                        </a>

                        <a href="#" className="p-6 bg-[#050508] border border-white/10 rounded-2xl hover:border-[#00c6ff] transition-all duration-300 group">
                            <Terminal className="w-8 h-8 text-[#00c6ff] mb-4" />
                            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#00c6ff] transition-colors">Code Examples</h3>
                            <p className="text-sm text-gray-400">Sample code and tutorials</p>
                        </a>
                    </div>

                    {/* Documentation Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {sections.map((section, idx) => (
                            <div key={idx} className="p-6 bg-[#050508] border border-white/10 rounded-2xl">
                                <h3 className="text-lg font-bold text-white mb-4">{section.title}</h3>
                                <ul className="space-y-3">
                                    {section.items.map((item, i) => (
                                        <li key={i}>
                                            <a href={item.href} className="text-sm text-gray-400 hover:text-[#00c6ff] transition-colors flex items-center gap-2">
                                                <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                                                {item.name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
