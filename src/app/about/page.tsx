"use client";

import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Users, Globe, Award, Heart } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            <section className="relative py-20 md:py-24 bg-[#020202] overflow-hidden">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 relative z-10 text-center pt-12">
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
                        We are building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Future of Voice</span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12 px-4">
                        SoundTekAI is the foundational AI company for voice. We help developers build the next generation of voice applications with the fastest, most powerful speech AI.
                    </p>
                </div>
            </section>

            <section className="py-20 md:py-24 bg-[#0A0A0A]">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center">
                        <div className="p-6 sm:p-8 bg-white/5 rounded-2xl border border-white/5">
                            <Users className="w-10 h-10 md:w-12 md:h-12 text-blue-400 mx-auto mb-4" />
                            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-2">100+</h3>
                            <p className="text-gray-400 text-sm sm:text-base">World-class Team Members</p>
                        </div>
                        <div className="p-6 sm:p-8 bg-white/5 rounded-2xl border border-white/5">
                            <Globe className="w-10 h-10 md:w-12 md:h-12 text-blue-400 mx-auto mb-4" />
                            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-2">10k+</h3>
                            <p className="text-gray-400 text-sm sm:text-base">Developers Building</p>
                        </div>
                        <div className="p-6 sm:p-8 bg-white/5 rounded-2xl border border-white/5">
                            <Award className="w-10 h-10 md:w-12 md:h-12 text-blue-400 mx-auto mb-4" />
                            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-2">#1</h3>
                            <p className="text-gray-400 text-sm sm:text-base">Noted for Speed & Accuracy</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-24 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 flex flex-col items-center text-center">
                    <Heart className="w-12 h-12 md:w-16 md:h-16 text-red-500 mb-6 fill-current animate-pulse" />
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Our Mission</h2>
                    <p className="text-lg sm:text-xl text-gray-400 max-w-4xl px-4">
                        To expose the world's audio intelligence. We believe that voice is the next major interface, and we are building the infrastructure to make it accessible to everyone.
                    </p>
                </div>
            </section>

            <Footer />
        </div>
    );
}
