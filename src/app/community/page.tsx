"use client";

import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Users, MessageSquare, Github, Globe, Calendar, ArrowRight, Heart, Sparkles } from "lucide-react";

export default function CommunityPage() {
    const socialLinks = [
        {
            name: "Discord",
            description: "Chat live with over 10,000 developers building with voice AI.",
            icon: <MessageSquare className="w-8 h-8 text-[#5865F2]" />,
            action: "Join Server",
            link: "https://discord.gg/deepgram",
            color: "hover:border-[#5865F2]/50 hover:shadow-[0_0_30px_-5px_rgba(88,101,242,0.3)]"
        },
        {
            name: "GitHub Discussions",
            description: "Ask technical questions, share projects, and get feedback.",
            icon: <Github className="w-8 h-8 text-white" />,
            action: "Start Discussion",
            link: "https://github.com/deepgram/deepgram-python-sdk/discussions",
            color: "hover:border-white/50 hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.2)]"
        },
        {
            name: "Twitter / X",
            description: "Follow us for the latest news, updates, and memes.",
            icon: <Globe className="w-8 h-8 text-[#1DA1F2]" />,
            action: "Follow @DeepgramAI",
            link: "https://twitter.com/deepgramai",
            color: "hover:border-[#1DA1F2]/50 hover:shadow-[0_0_30px_-5px_rgba(29,161,242,0.3)]"
        }
    ];

    const events = [
        {
            title: "Voice AI Hackathon 2026",
            date: "March 15-17, 2026",
            location: "San Francisco & Virtual",
            description: "Build the future of voice interfaces. $50k in prizes.",
            tags: ["Hackathon", "Virtual"]
        },
        {
            title: "Deepgram Developer Meetup",
            date: "February 28, 2026",
            location: "New York, NY",
            description: "Networking, tech talks, and pizza with the Deepgram team.",
            tags: ["Meetup", "In-Person"]
        },
        {
            title: "Building Real-Time Agents Workshop",
            date: "February 20, 2026",
            location: "Live Stream",
            description: "Deep dive into building low-latency voice bots with our engineers.",
            tags: ["Workshop", "Online"]
        }
    ];

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-24 bg-[#020202] overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(120,53,15,0.1),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-6 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#eea278] mb-8">
                        <Heart className="w-3 h-3 text-red-500 fill-current" />
                        Community First
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                        Join the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#eea278] to-orange-500">Global Community</span>
                    </h1>

                    <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed mb-12">
                        Connect with thousands of developers, share what you're building, and shape the future of voice AI together.
                    </p>
                </div>
            </section>

            {/* Social Links */}
            <section className="relative py-24 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {socialLinks.map((social, idx) => (
                            <a
                                key={idx}
                                href={social.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`group p-8 bg-[#0A0A0A] border border-white/10 rounded-2xl transition-all duration-300 ${social.color} hover:-translate-y-2 flex flex-col items-center text-center`}
                            >
                                <div className="mb-6 p-4 bg-white/5 rounded-full border border-white/5 group-hover:scale-110 transition-transform duration-300">
                                    {social.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3">{social.name}</h3>
                                <p className="text-gray-400 mb-8 flex-1">{social.description}</p>
                                <span className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-3 transition-all">
                                    {social.action}
                                    <ArrowRight className="w-4 h-4" />
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Events */}
            <section className="relative py-24 bg-[#0A0A0A] border-t border-white/5">
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-2">Upcoming Events</h2>
                            <p className="text-gray-400">Join us at hackathons, meetups, and workshops.</p>
                        </div>
                        <button className="hidden sm:flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10 transition-colors">
                            View All Events
                            <Calendar className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="space-y-4">
                        {events.map((event, idx) => (
                            <div key={idx} className="group relative bg-[#020202] border border-white/10 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 hover:border-[#eea278]/50 transition-colors">
                                <div className="flex-shrink-0 w-16 h-16 bg-[#eea278]/10 rounded-lg flex flex-col items-center justify-center text-[#eea278] border border-[#eea278]/20">
                                    <span className="text-xs font-bold uppercase">{event.date.split(' ')[0]}</span>
                                    <span className="text-2xl font-bold">{event.date.split(' ')[1].replace(',', '')}</span>
                                </div>

                                <div className="flex-1">
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {event.tags.map(tag => (
                                            <span key={tag} className="px-2 py-0.5 bg-white/5 text-gray-400 text-xs rounded border border-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#eea278] transition-colors">
                                        {event.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        {event.description}
                                    </p>
                                </div>

                                <div className="text-right flex-shrink-0 md:w-40">
                                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-2 justify-end">
                                        <Globe className="w-4 h-4" />
                                        {event.location}
                                    </div>
                                    <button className="text-white font-semibold text-sm hover:underline decoration-[#eea278] underline-offset-4">
                                        Register Now →
                                    </button>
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
