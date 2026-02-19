"use client";

import React, { useState, useEffect, useRef } from "react";
import { Mic, Play, Pause, Volume2, Terminal, Code2, Cpu, BrainCircuit, Sparkles, Loader2, StopCircle } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from 'framer-motion';

const DemoConsole = () => {
  // State
  const [activeTab, setActiveTab] = useState("stt"); // 'stt' | 'tts' | 'agent' | 'intel'
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Data State
  const [transcription, setTranscription] = useState("");
  const [ttsText, setTtsText] = useState("SoundTekAI is the future of voice intelligence.");

  // Agent State
  const [agentStatus, setAgentStatus] = useState<'idle' | 'listening' | 'processing' | 'speaking'>('idle');
  const [agentMessages, setAgentMessages] = useState<{ role: 'user' | 'agent', text: string, latency?: number }[]>([]);
  const [currentLatency, setCurrentLatency] = useState(0);

  // Intelligence State
  const [sentiment, setSentiment] = useState<'neutral' | 'positive' | 'negative'>('neutral');
  const [keywords, setKeywords] = useState<string[]>([]);

  // Refs
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Initialization
  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;

      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        audioContextRef.current = new AudioContextClass();
      }

      // Initialize Speech Recognition
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          let interim = "";
          let final = "";

          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) final += event.results[i][0].transcript;
            else interim += event.results[i][0].transcript;
          }

          if (final) {
            const newText = final.trim();

            // Branch Logic based on Tab
            if (activeTab === 'agent') {
              handleAgentInteraction(newText);
            } else if (activeTab === 'intel') {
              analyzeContent(newText);
              setTranscription(prev => prev + " " + newText);
            } else {
              setTranscription(prev => prev + " " + newText);
            }
          }
        };

        recognitionRef.current.onerror = (e: any) => {
          console.error("Speech Error", e);
          if (isRecording) stopRecording();
        };
      }
    }

    return () => {
      stopVisualizer();
      if (recognitionRef.current) recognitionRef.current.stop();
    }
  }, [activeTab]); // Re-init on tab change if needed, but mainly once

  // --- Visualizer Logic ---
  const startVisualizer = async () => {
    try {
      if (!audioContextRef.current) return;
      if (audioContextRef.current.state === 'suspended') await audioContextRef.current.resume();

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const analyser = audioContextRef.current.createAnalyser();
      analyser.fftSize = 256;
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyser);

      analyserRef.current = analyser;
      sourceRef.current = source;

      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const draw = () => {
        if (!analyserRef.current) return;
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserRef.current.getByteFrequencyData(dataArray);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        // Circular Visualization
        ctx.beginPath();
        // Use average volume for radius
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) sum += dataArray[i];
        const avg = sum / bufferLength;

        const radius = 40 + (avg / 2); // Dynamic radius

        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.strokeStyle = activeTab === 'agent' ? '#10b981' : '#00c6ff'; // Green for Agent, Blue for STT
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = activeTab === 'agent' ? '#10b981' : '#00c6ff';

        animationFrameRef.current = requestAnimationFrame(draw);
      };
      draw();

    } catch (e) {
      console.error("Visualizer Error", e);
    }
  };

  const stopVisualizer = () => {
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      // Stop stream tracks
      // (sourceRef.current.mediaStream as MediaStream).getTracks().forEach(t => t.stop());
    }
  };


  // --- Handlers ---

  const toggleRecording = async () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const startRecording = async () => {
    try {
      if (recognitionRef.current) recognitionRef.current.start();
      await startVisualizer();
      setIsRecording(true);
      if (activeTab === 'agent') setAgentStatus('listening');
    } catch (e) {
      toast.error("Could not start recording");
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    stopVisualizer();
    setIsRecording(false);
    if (activeTab === 'agent' && agentStatus === 'listening') setAgentStatus('processing');
  };

  // --- TTS Logic ---
  const toggleTts = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      if (!ttsText) return;
      const utterance = new SpeechSynthesisUtterance(ttsText);
      utterance.onend = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  // --- Agent Logic ---
  const handleAgentInteraction = (text: string) => {
    // Stop listening temporarily
    stopRecording();
    setAgentStatus('processing');

    // Add User Message
    const newMessage = { role: 'user' as const, text, latency: undefined };
    setAgentMessages(prev => [...prev, newMessage]);

    // Simulate LLM Processing
    const startTime = Date.now();
    setTimeout(() => {
      const latency = Date.now() - startTime;
      setCurrentLatency(latency);

      // Simple Mock Response Logic
      let response = "I'm listening. Please go on.";
      const lower = text.toLowerCase();
      if (lower.includes('hello')) response = "Hello! I am SoundTekAI's virtual assistant. How can I help you?";
      else if (lower.includes('price') || lower.includes('cost')) response = "Our pricing is flexible. Nova-2 starts at $0.0043 per minute.";
      else if (lower.includes('weather')) response = "I don't have a weather plugin connected, but I can transcribe weather reports with 99% accuracy.";

      setAgentMessages(prev => [
        ...prev.slice(0, -1), // Update latency on user msg if we wanted (complex), just adding agent msg here
        { role: 'user' as const, text, latency },
        { role: 'agent' as const, text: response }
      ]);

      setAgentStatus('speaking');

      // Speak Response
      const utterance = new SpeechSynthesisUtterance(response);
      utterance.onend = () => {
        setAgentStatus('idle');
        // Auto-listen again? Optional. Let's keep manual for control.
      };
      window.speechSynthesis.speak(utterance);

    }, 1200);
  };

  // --- Intelligence Logic ---
  const analyzeContent = (text: string) => {
    const lower = text.toLowerCase();
    // Mock Sentiment
    if (lower.includes('good') || lower.includes('great') || lower.includes('love')) setSentiment('positive');
    else if (lower.includes('bad') || lower.includes('hate') || lower.includes('error')) setSentiment('negative');
    else setSentiment('neutral');

    // Mock Keywords
    const newKw: string[] = [];
    if (lower.includes('meeting')) newKw.push('Meeting');
    if (lower.includes('urgent')) newKw.push('Urgent');
    if (lower.includes('schedule')) newKw.push('Schedule');

    if (newKw.length > 0) {
      setKeywords(prev => [...new Set([...prev, ...newKw])]);
      toast.success("Entity Detected");
    }
  };

  return (
    <section className="w-full bg-[#020202] py-12 lg:py-24 border-b border-white/5 relative overflow-hidden">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Minimal Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-6">
          <div>
            <h2 className="text-3xl font-light text-white mb-2">
              Interactive Console
            </h2>
            <p className="text-gray-500 font-mono text-sm max-w-lg">
              Test our models directly in the browser. Zero latency, maximum accuracy.
            </p>
          </div>

          {/* Tech Stack Indicators */}
          <div className="flex gap-4 mt-4 md:mt-0">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400 bg-white/5 px-3 py-1 rounded-sm border border-white/5">
              <Cpu className="w-3 h-3 text-[#00c6ff]" /> Nova-2 Model
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400 bg-white/5 px-3 py-1 rounded-sm border border-white/5">
              <Terminal className="w-3 h-3 text-green-400" /> WebSocket Stream
            </div>
          </div>
        </div>

        {/* MAIN IDE CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/10 rounded-lg overflow-hidden bg-[#0A0A0A] min-h-[600px] shadow-2xl shadow-black/50">

          {/* LEFT SIDEBAR navigation */}
          <div className="lg:col-span-1 bg-[#111] border-r border-white/10 flex flex-col items-center py-4 gap-4">
            <button onClick={() => setActiveTab('stt')} className={`p-3 rounded-md transition-all ${activeTab === 'stt' ? 'bg-[#00c6ff]/10 text-[#00c6ff]' : 'text-gray-500 hover:text-white'}`} title="Speech to Text">
              <Mic className="w-5 h-5" />
            </button>
            <button onClick={() => setActiveTab('tts')} className={`p-3 rounded-md transition-all ${activeTab === 'tts' ? 'bg-[#00c6ff]/10 text-[#00c6ff]' : 'text-gray-500 hover:text-white'}`} title="Text to Speech">
              <Volume2 className="w-5 h-5" />
            </button>
            <button onClick={() => setActiveTab('agent')} className={`p-3 rounded-md transition-all ${activeTab === 'agent' ? 'bg-[#00c6ff]/10 text-[#00c6ff]' : 'text-gray-500 hover:text-white'}`} title="Voice Agent">
              <BrainCircuit className="w-5 h-5" />
            </button>
            <button onClick={() => setActiveTab('intel')} className={`p-3 rounded-md transition-all ${activeTab === 'intel' ? 'bg-[#00c6ff]/10 text-[#00c6ff]' : 'text-gray-500 hover:text-white'}`} title="Intelligence">
              <Sparkles className="w-5 h-5" />
            </button>
            <div className="h-px w-8 bg-white/10 my-2" />
            <div className="p-3 text-gray-700"><Code2 className="w-5 h-5" /></div>
          </div>

          {/* MIDDLE: Input/Control Panel */}
          <div className="lg:col-span-5 bg-[#050505] border-r border-white/10 p-8 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00c6ff] to-transparent opacity-50" />

            <h3 className="text-white font-mono text-sm mb-8 flex items-center gap-2 z-10">
              <span className={`w-2 h-2 rounded-full animate-pulse ${isRecording || isPlaying ? 'bg-green-500' : 'bg-[#00c6ff]'} `} />
              {activeTab.toUpperCase()}_INPUT
            </h3>

            <div className="flex-grow flex flex-col items-center justify-center relative z-10 w-full">

              {/* STT TAB */}
              {activeTab === 'stt' && (
                <div className="flex flex-col items-center gap-6">
                  <div className="relative">
                    {/* Canvas Overlay for Visualizer */}
                    <canvas ref={canvasRef} width={200} height={200} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-60" />

                    <button
                      onClick={toggleRecording}
                      className={`relative z-10 w-24 h-24 rounded-full border border-dashed flex items-center justify-center transition-all duration-500
                                        ${isRecording ? 'border-[#00c6ff] shadow-[0_0_50px_rgba(0,198,255,0.2)] bg-[#00c6ff]/10' : 'border-gray-700 hover:border-gray-500 bg-[#111]'}`}
                    >
                      <Mic className={`w-8 h-8 ${isRecording ? 'text-[#00c6ff]' : 'text-gray-500'}`} />
                    </button>
                  </div>
                  <p className="font-mono text-xs text-center text-gray-500 tracking-widest uppercase">
                    {isRecording ? "Listening..." : "Click to Speak"}
                  </p>
                </div>
              )}

              {/* TTS TAB */}
              {activeTab === 'tts' && (
                <div className="w-full h-full flex flex-col gap-4">
                  <textarea
                    value={ttsText}
                    onChange={(e) => setTtsText(e.target.value)}
                    className="w-full h-48 bg-[#111] border border-white/10 rounded p-4 text-gray-300 font-mono text-sm focus:outline-none focus:border-[#00c6ff] resize-none"
                    placeholder="Enter text to synthesize..."
                  />
                  <button
                    onClick={toggleTts}
                    className="flex items-center justify-center gap-2 bg-white text-black font-bold py-3 rounded hover:bg-gray-200 transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isPlaying ? "Stop Synthesis" : "Generate Speech"}
                  </button>
                </div>
              )}

              {/* AGENT TAB */}
              {activeTab === 'agent' && (
                <div className="flex flex-col items-center gap-6">
                  <div className="relative">
                    <canvas ref={canvasRef} width={240} height={240} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-60" />

                    <button
                      onClick={toggleRecording}
                      className={`relative z-10 w-32 h-32 rounded-full border transition-all duration-500 flex items-center justify-center shadow-2xl
                               ${agentStatus === 'idle' ? 'border-gray-700 bg-[#111]' :
                          agentStatus === 'listening' ? 'border-green-500 bg-green-500/10 shadow-green-500/20' :
                            agentStatus === 'processing' ? 'border-yellow-500 bg-yellow-500/10 animate-pulse' :
                              'border-[#00c6ff] bg-[#00c6ff]/10 shadow-[#00c6ff]/20' // speaking
                        }`}
                    >
                      {agentStatus === 'idle' && <Mic className="w-8 h-8 text-gray-500" />}
                      {agentStatus === 'listening' && <Mic className="w-10 h-10 text-green-500 animate-pulse" />}
                      {agentStatus === 'processing' && <Loader2 className="w-10 h-10 text-yellow-500 animate-spin" />}
                      {agentStatus === 'speaking' && <Volume2 className="w-10 h-10 text-[#00c6ff] animate-bounce" />}
                    </button>
                  </div>
                  <div className="text-center">
                    <p className="font-mono text-xs text-gray-500 uppercase tracking-widest mb-1">Status</p>
                    <p className={`font-medium ${agentStatus === 'listening' ? 'text-green-500' :
                      agentStatus === 'processing' ? 'text-yellow-500' :
                        agentStatus === 'speaking' ? 'text-[#00c6ff]' : 'text-gray-400'
                      }`}>
                      {agentStatus.toUpperCase()}
                    </p>
                  </div>
                </div>
              )}

              {/* INTEL TAB */}
              {activeTab === 'intel' && (
                <div className="flex flex-col items-center gap-8 w-full">
                  {/* Sentiment Ring */}
                  <div className={`relative w-40 h-40 rounded-full border-4 flex items-center justify-center transition-colors duration-500
                        ${sentiment === 'positive' ? 'border-green-500 bg-green-500/5' :
                      sentiment === 'negative' ? 'border-red-500 bg-red-500/5' :
                        'border-gray-700 bg-white/5'}`}
                  >
                    <div className="text-center">
                      <p className="text-[10px] uppercase text-gray-500 mb-1">Sentiment</p>
                      <p className={`text-xl font-bold ${sentiment === 'positive' ? 'text-green-500' :
                        sentiment === 'negative' ? 'text-red-500' : 'text-gray-300'
                        }`}>
                        {sentiment.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={toggleRecording}
                    className={`w-full py-3 rounded border font-mono text-xs uppercase tracking-widest transition-colors
                            ${isRecording ? 'border-red-500/50 text-red-500 hover:bg-red-500/10' : 'border-[#00c6ff]/50 text-[#00c6ff] hover:bg-[#00c6ff]/10'}`}
                  >
                    {isRecording ? "Stop Analysis" : "Start Analysis Stream"}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Output/Terminal Panel */}
          <div className="lg:col-span-6 bg-[#020202] p-8 flex flex-col font-mono relative border-l border-white/5">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-gray-500 text-xs uppercase tracking-widest">
                {activeTab === 'agent' ? 'Conversation Log' : 'Terminal Output'}
              </h3>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                <div className="w-3 h-3 rounded-full bg-green-500/20" />
              </div>
            </div>

            <div className="flex-grow bg-[#0A0A0A] border border-white/5 rounded p-4 overflow-y-auto font-mono text-sm relative scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">

              {/* Placeholder when empty */}
              {(!transcription && !isRecording && agentMessages.length === 0) && (
                <div className="absolute inset-0 flex items-center justify-center text-gray-800 text-xs text-center">
                  // System Ready. Waiting for input...
                </div>
              )}

              {/* Agent Mode Chat */}
              {activeTab === 'agent' ? (
                <div className="flex flex-col gap-4">
                  {agentMessages.map((msg, i) => (
                    <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded text-xs ${msg.role === 'user' ? 'bg-[#00c6ff]/10 text-white border border-[#00c6ff]/20' : 'bg-[#111] text-gray-300 border border-white/10'}`}>
                        <span className="opacity-50 text-[10px] mb-1 block uppercase">{msg.role}</span>
                        {msg.text}
                      </div>
                      {msg.latency && <span className="text-[10px] text-green-500 mt-1">lat: {msg.latency}ms</span>}
                    </div>
                  ))}
                  {agentStatus === 'speaking' && agentMessages[agentMessages.length - 1].role === 'user' && (
                    <div className="text-gray-500 text-xs animate-pulse">Agent is thinking...</div>
                  )}
                </div>
              ) : (
                /* Standard Terminal Output for STT/TTS/Intel */
                <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {activeTab === 'intel' && (
                    <div className="mb-4 pb-4 border-b border-white/10">
                      <p className="text-gray-500 text-xs mb-2">// Detected Entities:</p>
                      <div className="flex flex-wrap gap-2">
                        {keywords.length > 0 ? keywords.map((k, i) => (
                          <span key={i} className="px-2 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs rounded">
                            {k}
                          </span>
                        )) : <span className="text-gray-700 text-xs italic">None</span>}
                      </div>
                    </div>
                  )}

                  {transcription}
                  {isRecording && <span className="w-2 h-4 bg-[#00c6ff] inline-block ml-1 animate-pulse align-middle" />}

                  {activeTab === 'tts' && !isPlaying && !ttsText && (
                    <span className="text-gray-600">// Output will appear here...</span>
                  )}
                </div>
              )}
            </div>

            <div className="mt-4 flex justify-between items-center text-[10px] text-gray-600">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isRecording || isPlaying || agentStatus !== 'idle' ? 'bg-green-500 animate-pulse' : 'bg-gray-700'}`} />
                <span>{isRecording ? 'LIVE STREAM' : 'OFFLINE'}</span>
              </div>
              <span className="font-mono">v2.4.0-stable</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default DemoConsole;