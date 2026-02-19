"use client";

import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { BookOpen, AlertCircle, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function ApiReferencePage() {
    const [copied, setCopied] = useState(false);

    const endpoints = [
        { method: "POST", path: "/v1/listen", desc: "Transcribe audio files or streams." },
        { method: "POST", path: "/v1/speak", desc: "Turn text into lifelike speech." },
        { method: "GET", path: "/v1/projects", desc: "List all projects you have access to." },
        { method: "GET", path: "/v1/usage", desc: "Retrieve usage statistics." }
    ];

    const copyToClipboard = () => {
        navigator.clipboard.writeText("curl https://api.deepgram.com/v1/listen");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            <div className="pt-24 lg:pt-32 pb-12 px-6 container mx-auto max-w-7xl flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* Sidebar */}
                <div className="hidden lg:block w-64 shrink-0 space-y-8 sticky top-32 h-fit">
                    <div>
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Core API</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="text-[#00c6ff] font-medium border-l-2 border-[#00c6ff] pl-4 -ml-4">Pre-recorded Audio</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Streaming Audio</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Text to Speech</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Management</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li className="hover:text-white cursor-pointer transition-colors">Projects</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Keys</li>
                            <li className="hover:text-white cursor-pointer transition-colors">Usage</li>
                        </ul>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 max-w-4xl">
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold text-white mb-4">API Reference</h1>
                        <p className="text-xl text-gray-400">
                            Complete documentation for the Deepgram API. All endpoints are prefixed with <code className="bg-white/10 px-2 py-1 rounded text-sm">https://api.deepgram.com</code>.
                        </p>
                    </div>

                    <div className="space-y-12">
                        <div className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden">
                            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
                                <h3 className="text-xl font-bold text-white">Transcribe Audio</h3>
                                <span className="px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded text-xs font-mono font-bold">POST /v1/listen</span>
                            </div>
                            <div className="p-6">
                                <p className="text-gray-400 mb-6">
                                    Transcribes audio from a URL or raw audio data. Supports over 30 languages and various audio formats.
                                </p>

                                <div className="bg-[#050508] rounded-lg p-4 font-mono text-xs text-gray-300 relative border border-white/10 group">
                                    <button
                                        onClick={copyToClipboard}
                                        className="absolute top-4 right-4 p-2 bg-white/10 rounded hover:bg-white/20 transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                                    </button>
                                    <span className="text-purple-400">curl</span> <span className="text-green-400">"https://api.deepgram.com/v1/listen?model=nova-2"</span> \<br />
                                    &nbsp;&nbsp;<span className="text-blue-400">-H</span> <span className="text-yellow-300">"Authorization: Token YOUR_DEEPGRAM_API_KEY"</span> \<br />
                                    &nbsp;&nbsp;<span className="text-blue-400">-H</span> <span className="text-yellow-300">"Content-Type: application/json"</span> \<br />
                                    &nbsp;&nbsp;<span className="text-blue-400">-d</span> <span className="text-yellow-300">{`'{"url":"https://static.deepgram.com/examples/interview_speech-analytics.wav"}'`}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-white mb-6">Endpoints Overview</h2>
                            <div className="overflow-x-auto rounded-xl border border-white/10">
                                <table className="w-full text-left text-sm text-gray-400">
                                    <thead className="bg-white/5 text-xs uppercase font-bold text-gray-500">
                                        <tr>
                                            <th className="px-6 py-4">Method</th>
                                            <th className="px-6 py-4">Endpoint</th>
                                            <th className="px-6 py-4">Description</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 bg-[#0A0A0A]">
                                        {endpoints.map((ep, idx) => (
                                            <tr key={idx} className="hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4 font-mono font-bold text-blue-400">{ep.method}</td>
                                                <td className="px-6 py-4 font-mono">{ep.path}</td>
                                                <td className="px-6 py-4">{ep.desc}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
