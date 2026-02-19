"use client";

import React, { useState } from 'react';
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Calendar, Clock, ArrowRight, User, Tag, X, Share2, Copy } from "lucide-react";

export default function BlogPage() {
    const [selectedPost, setSelectedPost] = useState<any>(null);
    const [selectedCategory, setSelectedCategory] = useState("All Posts");


    const featuredPost = {
        title: "The Future of Voice AI: Trends Shaping 2026",
        excerpt: "Explore how real-time voice processing, neural voice cloning, and multimodal AI are transforming the landscape of conversational interfaces.",
        author: "Sarah Chen",
        date: "Feb 10, 2026",
        readTime: "8 min read",
        category: "AI Trends",
        image: "/blog_future_voice.png"
    };

    const posts = [
        {
            title: "Building Real-Time Voice Agents with Low Latency",
            excerpt: "Learn how to optimize your voice AI applications for sub-second response times and natural conversations.",
            author: "Michael Rodriguez",
            date: "Feb 8, 2026",
            readTime: "6 min read",
            category: "Tutorial",
            image: "/blog_real_time_voice.png"
        },
        {
            title: "Enterprise Voice AI: Security & Compliance Guide",
            excerpt: "A comprehensive guide to implementing voice AI in enterprise environments while maintaining SOC 2 and HIPAA compliance.",
            author: "Emily Watson",
            date: "Feb 5, 2026",
            readTime: "10 min read",
            category: "Enterprise",
            image: "/blog_enterprise_security.png"
        },
        {
            title: "Speech Recognition Accuracy: Breaking the 99% Barrier",
            excerpt: "Deep dive into the techniques and models that enable industry-leading transcription accuracy.",
            author: "Dr. James Liu",
            date: "Feb 2, 2026",
            readTime: "12 min read",
            category: "Research",
            image: "/blog_speech_accuracy.png"
        },
        {
            title: "Voice Cloning Ethics: Navigating the New Frontier",
            excerpt: "Exploring the ethical implications and best practices for responsible voice synthesis technology.",
            author: "Alex Thompson",
            date: "Jan 30, 2026",
            readTime: "7 min read",
            category: "Ethics",
            image: "/feature_support.png"
        },
        {
            title: "Multilingual Voice AI: Supporting 100+ Languages",
            excerpt: "How modern speech models handle linguistic diversity and cultural nuances across global markets.",
            author: "Maria Garcia",
            date: "Jan 28, 2026",
            readTime: "9 min read",
            category: "Technology",
            image: "/journey_enterprise.png"
        },
        {
            title: "From Prototype to Production: Scaling Voice AI",
            excerpt: "Best practices for taking your voice AI application from development to serving millions of users.",
            author: "David Kim",
            date: "Jan 25, 2026",
            readTime: "11 min read",
            category: "DevOps",
            image: "/feature_scale.png"
        }
    ];

    const categories = [
        "All Posts",
        "AI Trends",
        "Tutorial",
        "Enterprise",
        "Research",
        "Technology"
    ];

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-24 bg-[#020202] overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.05),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-6 relative z-10">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-8">
                            <Tag className="w-3 h-3" />
                            Blog & Insights
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                            Voice AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Insights</span>
                        </h1>

                        <p className="text-xl text-gray-400 font-light leading-relaxed">
                            Expert perspectives, technical deep-dives, and the latest trends in voice AI technology.
                        </p>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="sticky top-16 z-40 bg-[#020202]/80 backdrop-blur-xl border-b border-white/5">
                <div className="container mx-auto max-w-7xl px-6 py-4">
                    <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                        {categories.map((category, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${selectedCategory === category
                                    ? 'bg-[#00c6ff] text-black'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            <section className="relative py-16 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-white">Featured Article</h2>
                    </div>

                    <div
                        className="group relative bg-[#050508] border border-white/10 rounded-3xl overflow-hidden hover:border-[#00c6ff]/50 transition-all duration-500 cursor-pointer"
                        onClick={() => setSelectedPost(featuredPost)}
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                            {/* Image */}
                            <div className="relative h-[400px] lg:h-auto overflow-hidden">
                                <img
                                    src={featuredPost.image}
                                    alt={featuredPost.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent opacity-60" />

                                <div className="absolute top-6 left-6">
                                    <span className="px-3 py-1 bg-[#00c6ff] text-black text-xs font-bold rounded-full">
                                        {featuredPost.category}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8 lg:p-12 flex flex-col justify-center">
                                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4" />
                                        {featuredPost.author}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        {featuredPost.date}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4" />
                                        {featuredPost.readTime}
                                    </div>
                                </div>

                                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-[#00c6ff] transition-colors">
                                    {featuredPost.title}
                                </h3>

                                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                    {featuredPost.excerpt}
                                </p>

                                <button className="flex items-center gap-2 text-[#00c6ff] font-semibold group-hover:gap-4 transition-all">
                                    Read Article
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="relative py-16 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-white">Latest Articles</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts
                            .filter(post => selectedCategory === "All Posts" || post.category === selectedCategory)
                            .map((post, idx) => (
                                <article
                                    key={idx}
                                    className="group bg-[#050508] border border-white/10 rounded-2xl overflow-hidden hover:border-[#00c6ff]/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                                    onClick={() => setSelectedPost(post)}
                                >
                                    {/* Image */}
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#050508] to-transparent opacity-60" />

                                        <div className="absolute top-4 left-4">
                                            <span className="px-2 py-1 bg-black/50 backdrop-blur-sm text-white text-xs font-bold rounded-full border border-white/20">
                                                {post.category}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                                            <div className="flex items-center gap-1">
                                                <Calendar className="w-3 h-3" />
                                                {post.date}
                                            </div>
                                            <span>•</span>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {post.readTime}
                                            </div>
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00c6ff] transition-colors line-clamp-2">
                                            {post.title}
                                        </h3>

                                        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                                            {post.excerpt}
                                        </p>

                                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                                <User className="w-4 h-4" />
                                                {post.author}
                                            </div>
                                            <button className="text-[#00c6ff] text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                                                Read
                                                <ArrowRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                    </div>


                </div>
            </section>



            {/* Blog Modal */}
            {selectedPost && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                    <div
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                        onClick={() => setSelectedPost(null)}
                    />
                    <div className="relative w-full max-w-4xl bg-[#0b0b0d] border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
                        {/* Scrollable Content */}
                        <div className="overflow-y-auto scrollbar-hide">
                            {/* Hero Image */}
                            <div className="relative h-64 sm:h-80 w-full shrink-0">
                                <img
                                    src={selectedPost.image}
                                    alt={selectedPost.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] to-transparent" />
                                <button
                                    onClick={() => setSelectedPost(null)}
                                    className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white backdrop-blur-md transition-colors border border-white/10"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="p-8 sm:p-12">
                                {/* Meta */}
                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6">
                                    <span className="px-3 py-1 bg-[#00c6ff]/10 text-[#00c6ff] border border-[#00c6ff]/20 rounded-full font-semibold">
                                        {selectedPost.category}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4" />
                                        {selectedPost.author}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        {selectedPost.date}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4" />
                                        {selectedPost.readTime}
                                    </div>
                                </div>

                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
                                    {selectedPost.title}
                                </h2>

                                <div className="prose prose-invert prose-lg max-w-none">
                                    <p className="lead text-xl text-gray-300 mb-8 font-light">
                                        {selectedPost.excerpt}
                                    </p>

                                    <p className="text-gray-400 mb-6">
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                    </p>

                                    <h3 className="text-2xl font-bold text-white mt-8 mb-4">Key Innovation</h3>
                                    <p className="text-gray-400 mb-6">
                                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                    </p>

                                    <blockquote className="border-l-4 border-[#00c6ff] pl-4 italic text-gray-300 my-8">
                                        "Voice technology is not just about speech recognition; it's about understanding the nuances of human communication at scale."
                                    </blockquote>

                                    <h3 className="text-2xl font-bold text-white mt-8 mb-4">Future Implications</h3>
                                    <p className="text-gray-400 mb-6">
                                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="p-6 border-t border-white/10 bg-[#0b0b0d] shrink-0 flex justify-end gap-4">
                            <button
                                onClick={() => setSelectedPost(null)}
                                className="px-6 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(window.location.href);
                                    alert("Article link copied to clipboard!");
                                }}
                                className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-[#00c6ff] text-black hover:bg-white transition-colors flex items-center gap-2"
                            >
                                <Share2 className="w-4 h-4" />
                                Share Article
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}
