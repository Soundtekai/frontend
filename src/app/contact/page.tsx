"use client";

import { useState } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, Loader2 } from "lucide-react";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("https://formspree.io/f/xlgwbyyy", {
                method: "POST",
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setIsSuccess(true);
                form.reset();
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            alert("Error sending message. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-32 bg-[#020202] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.05),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-6 relative z-10">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-8">
                            <MessageSquare className="w-3 h-3" />
                            Get in Touch
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">talk.</span>
                        </h1>

                        <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                            Have questions? We're here to help. Reach out to our team and we'll get back to you within 24 hours.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="p-8 bg-[#050508] border border-white/10 rounded-2xl">
                                <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>

                                {isSuccess ? (
                                    <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                                        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                                            <CheckCircle2 className="w-10 h-10 text-green-500" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                                        <p className="text-gray-400 max-w-md">
                                            Thanks for reaching out. Our team will get back to you within 24 hours.
                                        </p>
                                        <button
                                            onClick={() => setIsSuccess(false)}
                                            className="mt-8 text-[#00c6ff] hover:text-white transition-colors text-sm font-semibold"
                                        >
                                            Send another message
                                        </button>
                                    </div>
                                ) : (
                                    <form
                                        onSubmit={handleSubmit}
                                        className="space-y-6"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                                    First Name
                                                </label>
                                                <input
                                                    type="text"
                                                    name="firstName"
                                                    required
                                                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#00c6ff] transition-colors"
                                                    placeholder="First name"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                                    Last Name
                                                </label>
                                                <input
                                                    type="text"
                                                    name="lastName"
                                                    required
                                                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#00c6ff] transition-colors"
                                                    placeholder="Last name"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#00c6ff] transition-colors"
                                                placeholder="your@email.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                                Company
                                            </label>
                                            <input
                                                type="text"
                                                name="company"
                                                className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#00c6ff] transition-colors"
                                                placeholder="Your Company"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                                Message
                                            </label>
                                            <textarea
                                                rows={6}
                                                name="message"
                                                required
                                                className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#00c6ff] transition-colors resize-none"
                                                placeholder="Tell us about your project..."
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <Send className="w-4 h-4" />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-6">
                            <div className="p-6 bg-[#050508] border border-white/10 rounded-2xl">
                                <div className="w-12 h-12 rounded-lg bg-[#00c6ff]/10 border border-[#00c6ff]/20 flex items-center justify-center mb-4 text-[#00c6ff]">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">Email</h3>
                                <p className="text-gray-400">assist@soundtekai.com</p>
                            </div>

                            <div className="p-6 bg-[#050508] border border-white/10 rounded-2xl">
                                <div className="w-12 h-12 rounded-lg bg-[#00c6ff]/10 border border-[#00c6ff]/20 flex items-center justify-center mb-4 text-[#00c6ff]">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">Phone</h3>
                                <p className="text-gray-400">+1 415-552-2523</p>
                                <p className="text-sm text-gray-500 mt-1">Mon-Fri 9am-6pm PST</p>
                            </div>

                            <div className="p-6 bg-[#050508] border border-white/10 rounded-2xl">
                                <div className="w-12 h-12 rounded-lg bg-[#00c6ff]/10 border border-[#00c6ff]/20 flex items-center justify-center mb-4 text-[#00c6ff]">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">Office</h3>
                                <p className="text-gray-400">
                                    1655 Market St<br />
                                    San Francisco, CA 94102<br />
                                    United States
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
