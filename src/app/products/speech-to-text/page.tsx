import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Mic, Zap, Globe, Check, ArrowRight, Code2 } from "lucide-react";

export default function SpeechToTextPage() {
    const features = [
        "99% accuracy across 100+ languages",
        "Real-time streaming transcription",
        "Speaker diarization & identification",
        "Custom vocabulary & formatting",
        "Profanity filtering & redaction",
        "Punctuation & capitalization"
    ];

    const useCases = [
        {
            title: "Contact Centers",
            description: "Transcribe customer calls in real-time for quality assurance and analytics"
        },
        {
            title: "Media & Broadcasting",
            description: "Generate accurate captions and subtitles for video content"
        },
        {
            title: "Medical Documentation",
            description: "Convert doctor-patient conversations into structured notes"
        },
        {
            title: "Legal & Compliance",
            description: "Transcribe depositions, hearings, and legal proceedings"
        }
    ];

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-32 bg-[#020202] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.05),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00c6ff] mb-8">
                                <Mic className="w-3 h-3" />
                                Speech-to-Text API
                            </div>

                            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                                Turn Speech into <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Text</span>
                            </h1>

                            <p className="text-xl text-gray-400 mb-8 font-light leading-relaxed">
                                Industry-leading speech recognition with 99% accuracy. Real-time streaming or batch processing in 100+ languages.
                            </p>

                            <div className="space-y-3 mb-8">
                                {features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3 text-gray-300">
                                        <Check className="w-5 h-5 text-[#00c6ff] flex-shrink-0" />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href="https://app.soundtekai.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    Try Free
                                    <ArrowRight className="w-4 h-4" />
                                </a>
                                <a
                                    href="/docs"
                                    className="px-8 py-4 bg-white/5 text-white font-bold rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    <Code2 className="w-4 h-4" />
                                    View Docs
                                </a>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="p-8 bg-[#050508] border border-white/10 rounded-2xl">
                                <div className="flex items-center gap-2 mb-4 text-xs text-gray-500 font-mono">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                                    </div>
                                    <span>example.js</span>
                                </div>
                                <pre className="text-sm text-gray-300 font-mono overflow-x-auto">
                                    {`const { Deepgram } = require('@deepgram/sdk');

const deepgram = new Deepgram(API_KEY);

const response = await deepgram
  .transcription
  .preRecorded({
    url: 'https://example.com/audio.mp3'
  }, {
    punctuate: true,
    language: 'en-US',
    model: 'nova-2'
  });

console.log(response.results);`}
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="relative py-24 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <h2 className="text-4xl font-bold text-white text-center mb-16">
                        Use Cases
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {useCases.map((useCase, idx) => (
                            <div
                                key={idx}
                                className="p-8 bg-[#050508] border border-white/10 rounded-2xl hover:border-[#00c6ff] transition-all duration-300"
                            >
                                <h3 className="text-xl font-bold text-white mb-3">{useCase.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{useCase.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className="relative py-24 bg-[#020202]">
                <div className="container mx-auto max-w-4xl px-6">
                    <div className="p-12 bg-gradient-to-br from-[#0A0A0A] to-[#050508] border border-white/10 rounded-3xl text-center">
                        <h2 className="text-4xl font-bold text-white mb-4">
                            Simple Pricing
                        </h2>
                        <div className="text-5xl font-bold text-[#00c6ff] mb-2">$0.0043</div>
                        <p className="text-gray-400 mb-8">per minute of audio</p>
                        <a href="https://app.soundtekai.com/" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all duration-300">
                            Try Free
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
