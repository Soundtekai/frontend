import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Rocket, Terminal, Check, Copy } from "lucide-react";

export default function QuickStartPage() {
    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-32 bg-[#020202] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.05),transparent_70%)]" />

                <div className="container mx-auto max-w-4xl px-6 relative z-10">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-8">
                            <Rocket className="w-3 h-3" />
                            Quick Start Guide
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                            Get Started in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">5 Minutes</span>
                        </h1>

                        <p className="text-xl text-gray-400 font-light leading-relaxed">
                            Follow these simple steps to integrate SoundTekAI into your application.
                        </p>
                    </div>

                    {/* Steps */}
                    <div className="space-y-8">
                        {/* Step 1 */}
                        <div className="p-8 bg-[#050508] border border-white/10 rounded-2xl">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[#00c6ff] text-black font-bold flex items-center justify-center">
                                    1
                                </div>
                                <h2 className="text-2xl font-bold text-white">Sign Up & Get API Key</h2>
                            </div>
                            <p className="text-gray-400 mb-4">
                                Create a free account and get your API key from the dashboard. You'll receive $200 in free credits.
                            </p>
                            <a href="https://app.soundtekai.com/" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all duration-300">
                                Try Free
                            </a>
                        </div>

                        {/* Step 2 */}
                        <div className="p-8 bg-[#050508] border border-white/10 rounded-2xl">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[#00c6ff] text-black font-bold flex items-center justify-center">
                                    2
                                </div>
                                <h2 className="text-2xl font-bold text-white">Install SDK</h2>
                            </div>
                            <p className="text-gray-400 mb-4">
                                Install the SoundTekAI SDK for your preferred language:
                            </p>
                            <div className="bg-[#0A0A0A] border border-white/5 rounded-lg p-4 font-mono text-sm">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-gray-500"># Node.js</span>
                                    <button className="text-gray-500 hover:text-white transition-colors">
                                        <Copy className="w-4 h-4" />
                                    </button>
                                </div>
                                <code className="text-[#00c6ff]">npm install @deepgram/sdk</code>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="p-8 bg-[#050508] border border-white/10 rounded-2xl">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[#00c6ff] text-black font-bold flex items-center justify-center">
                                    3
                                </div>
                                <h2 className="text-2xl font-bold text-white">Make Your First Request</h2>
                            </div>
                            <p className="text-gray-400 mb-4">
                                Transcribe your first audio file:
                            </p>
                            <div className="bg-[#0A0A0A] border border-white/5 rounded-lg p-4 font-mono text-sm overflow-x-auto">
                                <pre className="text-gray-300">
                                    {`const { Deepgram } = require('@deepgram/sdk');

const deepgram = new Deepgram('YOUR_API_KEY');

const response = await deepgram
  .transcription
  .preRecorded({
    url: 'https://example.com/audio.mp3'
  });

console.log(response.results);`}
                                </pre>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="p-8 bg-[#050508] border border-white/10 rounded-2xl">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-10 h-10 rounded-full bg-[#00c6ff] text-black font-bold flex items-center justify-center">
                                    4
                                </div>
                                <h2 className="text-2xl font-bold text-white">Explore Features</h2>
                            </div>
                            <p className="text-gray-400 mb-4">
                                You're all set! Now explore advanced features:
                            </p>
                            <ul className="space-y-3">
                                {[
                                    "Real-time streaming transcription",
                                    "Speaker diarization",
                                    "Custom vocabulary",
                                    "Multiple language support"
                                ].map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300">
                                        <Check className="w-5 h-5 text-[#00c6ff] flex-shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Next Steps */}
                    <div className="mt-12 p-8 bg-gradient-to-br from-[#0A0A0A] to-[#050508] border border-white/10 rounded-2xl text-center">
                        <h2 className="text-2xl font-bold text-white mb-4">Need Help?</h2>
                        <p className="text-gray-400 mb-6">
                            Check out our documentation or join our community for support.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="/docs" className="px-6 py-3 bg-white/5 text-white font-bold rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-300">
                                View Docs
                            </a>
                            <a href="#" className="px-6 py-3 bg-white/5 text-white font-bold rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-300">
                                Join Discord
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
