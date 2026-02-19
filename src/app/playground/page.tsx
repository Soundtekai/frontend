"use client";

import Link from "next/link";
import React, { useState } from 'react';
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Play, Settings, Code, FileAudio, ChevronDown, Check, Copy } from "lucide-react";

export default function PlaygroundPage() {
    const [isProcessing, setIsProcessing] = useState(false);
    const [response, setResponse] = useState<string | null>(null);

    const handleRun = () => {
        setIsProcessing(true);
        // Simulate API call
        setTimeout(() => {
            setResponse(JSON.stringify({
                metadata: {
                    transaction_key: "txn_1234567890",
                    request_id: "req_0987654321",
                    sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
                    created: "2026-02-12T10:00:00.000Z",
                    duration: 12.5,
                    channels: 1
                },
                results: {
                    channels: [
                        {
                            alternatives: [
                                {
                                    transcript: "Welcome to the future of voice AI. This is a real-time transcription test.",
                                    confidence: 0.998,
                                    words: [
                                        { word: "welcome", start: 0.0, end: 0.4, confidence: 0.99 },
                                        { word: "to", start: 0.4, end: 0.5, confidence: 0.99 },
                                        { word: "the", start: 0.5, end: 0.6, confidence: 0.99 },
                                        { word: "future", start: 0.6, end: 1.1, confidence: 0.98 },
                                        { word: "of", start: 1.1, end: 1.2, confidence: 0.99 },
                                        { word: "voice", start: 1.2, end: 1.6, confidence: 0.99 },
                                        { word: "ai", start: 1.6, end: 1.9, confidence: 0.95 }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            }, null, 2));
            setIsProcessing(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#020202] text-white font-sans selection:bg-[#00c6ff]/30">
            <Header />

            <div className="pt-24 pb-12 px-6 container mx-auto max-w-7xl h-[calc(100vh-80px)] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">API Playground</h1>
                        <p className="text-gray-400 text-sm">Test our models with zero code setup.</p>
                    </div>
                    <div className="flex gap-3">
                        <a
                            href="https://app.soundtekai.com/dashboard"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors flex items-center gap-2"
                        >
                            <Settings className="w-4 h-4" />
                            API Keys
                        </a>
                        <Link href="/docs" className="px-4 py-2 bg-[#00c6ff]/10 text-[#00c6ff] border border-[#00c6ff]/20 rounded-lg text-sm font-medium hover:bg-[#00c6ff]/20 transition-colors">
                            View Documentation
                        </Link>
                    </div>
                </div>

                {/* Main Interface */}
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">

                    {/* Left Panel: Configuration */}
                    <div className="lg:col-span-4 bg-[#0A0A0A] border border-white/10 rounded-xl flex flex-col overflow-hidden">
                        <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-2">
                            <Settings className="w-4 h-4 text-gray-400" />
                            <span className="text-sm font-semibold text-gray-300">Configuration</span>
                        </div>

                        <div className="p-6 space-y-8 overflow-y-auto">
                            {/* Model Selection */}
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Model</label>
                                <div className="relative">
                                    <select className="w-full bg-[#050508] border border-white/10 rounded-lg px-4 py-3 text-sm text-white appearance-none focus:outline-none focus:border-[#00c6ff] transition-colors">
                                        <option>Nova-2 (General)</option>
                                        <option>Nova-2 (Phone Call)</option>
                                        <option>Enhanced</option>
                                        <option>Base</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Language Selection */}
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Language</label>
                                <div className="relative">
                                    <select className="w-full bg-[#050508] border border-white/10 rounded-lg px-4 py-3 text-sm text-white appearance-none focus:outline-none focus:border-[#00c6ff] transition-colors">
                                        <option>English (US)</option>
                                        <option>Spanish</option>
                                        <option>French</option>
                                        <option>German</option>
                                        <option>Hindi</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Features */}
                            <div className="space-y-4">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Features</label>
                                {[
                                    "Smart Formatting",
                                    "Diarization",
                                    "Punctuation",
                                    "Numerals",
                                    "Profanity Filter"
                                ].map((feature) => (
                                    <label key={feature} className="flex items-center gap-3 cursor-pointer group">
                                        <div className="w-5 h-5 rounded border border-white/20 bg-[#050508] flex items-center justify-center group-hover:border-[#00c6ff] transition-colors">
                                            <Check className="w-3 h-3 text-[#00c6ff] opacity-0 group-hover:opacity-100 transition-opacity" />
                                            {/* Note: In a real app, this would be controlled */}
                                        </div>
                                        <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{feature}</span>
                                    </label>
                                ))}
                            </div>

                            {/* Audio Input */}
                            <div className="space-y-3 pt-4 border-t border-white/10">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Audio Source</label>
                                <div className="border-2 border-dashed border-white/10 rounded-xl p-6 text-center hover:border-[#00c6ff]/30 hover:bg-white/5 transition-all cursor-pointer">
                                    <FileAudio className="w-8 h-8 text-gray-500 mx-auto mb-3" />
                                    <p className="text-sm text-gray-300 font-medium">Click to upload audio</p>
                                    <p className="text-xs text-gray-500 mt-1">MP3, WAV, FLAC text-to-speech</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border-t border-white/10 bg-[#050508]">
                            <button
                                onClick={handleRun}
                                disabled={isProcessing}
                                className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${isProcessing ? 'bg-white/10 text-gray-400 cursor-not-allowed' : 'bg-[#00c6ff] text-black hover:bg-white hover:scale-[1.02]'}`}
                            >
                                {isProcessing ? (
                                    <>Processing...</>
                                ) : (
                                    <>
                                        <Play className="w-4 h-4 fill-current" />
                                        Run Request
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Right Panel: Response */}
                    <div className="lg:col-span-8 bg-[#0A0A0A] border border-white/10 rounded-xl flex flex-col overflow-hidden relative group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.02),transparent_50%)] pointer-events-none" />

                        <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Code className="w-4 h-4 text-gray-400" />
                                <span className="text-sm font-semibold text-gray-300">JSON Response</span>
                            </div>
                            {response && (
                                <button className="text-xs text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors">
                                    <Copy className="w-3 h-3" />
                                    Copy JSON
                                </button>
                            )}
                        </div>

                        <div className="flex-1 p-6 overflow-auto font-mono text-sm">
                            {response ? (
                                <pre className="text-gray-300 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                    <code dangerouslySetInnerHTML={{
                                        __html: response.replace(/"key"/g, '<span class="text-blue-400">"key"</span>').replace(/: ".*"/g, (match) => `: <span class="text-green-400">${match.substring(2)}</span>`)
                                    }} />
                                </pre>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-gray-500">
                                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                        <Play className="w-6 h-6 text-gray-600 ml-1" />
                                    </div>
                                    <p className="font-medium">Ready to run</p>
                                    <p className="text-sm mt-1">Configure your request and click Run to see results.</p>
                                </div>
                            )}
                        </div>

                        {/* Status Bar */}
                        <div className="px-4 py-2 border-t border-white/10 bg-[#050508] flex items-center justify-between text-xs text-gray-500 font-mono">
                            <div className="flex gap-4">
                                <span>Status: {response ? <span className="text-green-500">200 OK</span> : 'Idle'}</span>
                                <span>Time: {response ? '1.24s' : '--'}</span>
                            </div>
                            <div>
                                api.deepgram.com/v1/listen
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
