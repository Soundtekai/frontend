"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import Link from 'next/link';

const BlogPreview = () => {
    const posts = [
        {
            title: "The Future of Voice AI: Trends Shaping 2026",
            excerpt: "Explore how real-time voice processing, neural voice cloning, and multimodal AI are transforming conversational interfaces.",
            author: "Sarah Chen",
            date: "Feb 10, 2026",
            readTime: "8 min",
            category: "AI Trends",
            image: "/api/placeholder/600/400"
        },
        {
            title: "Building Real-Time Voice Agents with Low Latency",
            excerpt: "Learn how to optimize your voice AI applications for sub-second response times and natural conversations.",
            author: "Michael Rodriguez",
            date: "Feb 8, 2026",
            readTime: "6 min",
            category: "Tutorial",
            image: "/api/placeholder/600/400"
        },
        {
            title: "Enterprise Voice AI: Security & Compliance",
            excerpt: "A comprehensive guide to implementing voice AI in enterprise environments while maintaining compliance.",
            author: "Emily Watson",
            date: "Feb 5, 2026",
            readTime: "10 min",
            category: "Enterprise",
            image: "/api/placeholder/600/400"
        }
    ];

    return (
        <section className="relative py-16 lg:py-32 bg-[#020202] overflow-hidden border-t border-white/5">
            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.03),transparent_70%)]" />

            <div className="container mx-auto max-w-7xl px-6 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-6"
                        >
                            <BookOpen className="w-3 h-3" />
                            Latest Insights
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
                        >
                            From the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Blog</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-gray-400 max-w-2xl font-light"
                        >
                            Expert perspectives, technical deep-dives, and the latest trends in voice AI.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="mt-6 md:mt-0"
                    >
                        <Link
                            href="/blog"
                            className="group flex items-center gap-2 px-6 py-3 bg-white/5 text-white font-semibold rounded-lg border border-white/10 hover:bg-white/10 hover:border-[#00c6ff] transition-all duration-300"
                        >
                            View All Articles
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {posts.map((post, idx) => (
                        <motion.article
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                        >
                            <Link href="/blog" className="group block">
                                <div className="bg-[#050508] border border-white/10 rounded-2xl overflow-hidden hover:border-[#00c6ff]/50 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">

                                    {/* Image */}
                                    <div className="relative h-56 overflow-hidden">
                                        <img
                                            src={
                                                idx === 0 ? "/blog_future_voice.png" :
                                                    idx === 1 ? "/blog_real_time_voice.png" :
                                                        "/blog_enterprise_security.png"
                                            }
                                            alt={post.title}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />

                                        {/* Gradient Overlay for Text Readability */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent opacity-60" />

                                        {/* Category Badge */}
                                        <div className="absolute top-4 left-4 z-20">
                                            <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-white text-xs font-bold rounded-full border border-white/20 shadow-lg">
                                                {post.category}
                                            </span>
                                        </div>

                                        {/* Hover Overlay */}
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 z-10" />
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 flex-1 flex flex-col">
                                        {/* Meta */}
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

                                        {/* Title */}
                                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00c6ff] transition-colors line-clamp-2">
                                            {post.title}
                                        </h3>

                                        {/* Excerpt */}
                                        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                                            {post.excerpt}
                                        </p>

                                        {/* Author & CTA */}
                                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                            <span className="text-sm text-gray-400">{post.author}</span>
                                            <div className="text-[#00c6ff] text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                                                Read
                                                <ArrowRight className="w-4 h-4" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <p className="text-gray-400 mb-6">
                        Want to stay updated with the latest in voice AI?
                    </p>
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#00c6ff] to-cyan-400 text-black font-bold rounded-lg hover:shadow-[0_0_40px_rgba(0,198,255,0.3)] transition-all duration-300"
                    >
                        Explore All Articles
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default BlogPreview;
