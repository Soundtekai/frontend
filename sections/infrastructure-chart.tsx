"use client";

import React, { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Line, OrbitControls, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";

// --- GLOBAL INFRASTRUCTURE COMPONENT --- //
const GlobalInfrastructure = () => {
    return (
        <section className="relative py-32 bg-[#020202] overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">

                {/* Header */}
                <div className="text-center mb-16 max-w-3xl">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6"
                    >
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Global Light-Speed Network</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-lg text-gray-500 max-w-2xl mx-auto"
                    >
                        75ms latency anywhere on Earth. Our distributed GPU clusters process voice at the edge.
                    </motion.p>
                </div>

                {/* 3D Globe Container */}
                <div className="w-full h-[600px] md:h-[800px] relative rounded-3xl border border-white/10 bg-[#050508] overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,198,255,0.02),transparent_70%)] pointer-events-none" />

                    <div className="absolute inset-0 z-0">
                        <Canvas camera={{ position: [0, 0, 2.2], fov: 45 }}>
                            <fog attach="fog" args={['#050508', 2, 6]} />
                            <ambientLight intensity={0.2} />
                            <pointLight position={[10, 10, 10]} intensity={1.5} color="#00c6ff" />

                            <ParticleGlobe />
                            <DataBeams />
                            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
                        </Canvas>
                    </div>

                    {/* Overlay Stats - HUD Style */}
                    <div className="absolute bottom-8 left-8 flex gap-8 z-10 pointer-events-none">
                        <div className="flex flex-col border-l-2 border-[#00c6ff] pl-4">
                            <span className="text-3xl font-bold text-white font-mono">24</span>
                            <span className="text-[10px] text-[#00c6ff] uppercase tracking-widest font-bold">Data Centers</span>
                        </div>
                        <div className="flex flex-col border-l-2 border-green-500 pl-4">
                            <span className="text-3xl font-bold text-white font-mono">99.99%</span>
                            <span className="text-[10px] text-green-500 uppercase tracking-widest font-bold">Uptime</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- 3D PARTICLE GLOBE --- //
const ParticleGlobe = () => {
    const pointsRef = useRef<THREE.Points>(null);

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y += 0.0005;
        }
    });

    // Generate points on sphere surface
    const points = useMemo(() => {
        const count = 3000;
        const temp = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3); // For gradient if needed

        for (let i = 0; i < count; i++) {
            const phi = Math.acos(-1 + (2 * i) / count);
            const theta = Math.sqrt(count * Math.PI) * phi;

            // Sphere equation
            const r = 1;
            const x = r * Math.cos(theta) * Math.sin(phi);
            const y = r * Math.sin(theta) * Math.sin(phi);
            const z = r * Math.cos(phi);

            temp[i * 3] = x;
            temp[i * 3 + 1] = y;
            temp[i * 3 + 2] = z;
        }
        return temp;
    }, []);

    return (
        <group>
            {/* Inner Dark Sphere to block background stars/lines looking weird */}
            <Sphere args={[0.98, 64, 64]}>
                <meshBasicMaterial color="#020202" />
            </Sphere>

            {/* Particle Cloud */}
            <Points ref={pointsRef} positions={points} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#00c6ff"
                    size={0.012}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.6}
                />
            </Points>
        </group>
    );
};

// --- DATA BEAMS (Animated Arcs) --- //
const DataBeams = () => {
    const linesRef = useRef<THREE.Group>(null);

    // Create random connections (arcs)
    const connections = useMemo(() => {
        const lines = [];
        for (let i = 0; i < 15; i++) {
            // Random start/end on sphere
            const u1 = Math.random(); const v1 = Math.random();
            const theta1 = 2 * Math.PI * u1; const phi1 = Math.acos(2 * v1 - 1);
            const start = new THREE.Vector3(
                Math.sin(phi1) * Math.cos(theta1),
                Math.sin(phi1) * Math.sin(theta1),
                Math.cos(phi1)
            );

            const u2 = Math.random(); const v2 = Math.random();
            const theta2 = 2 * Math.PI * u2; const phi2 = Math.acos(2 * v2 - 1);
            const end = new THREE.Vector3(
                Math.sin(phi2) * Math.cos(theta2),
                Math.sin(phi2) * Math.sin(theta2),
                Math.cos(phi2)
            );

            // Control point for arc height
            const mid = start.clone().add(end).multiplyScalar(1.5);
            const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
            const points = curve.getPoints(24);
            lines.push(points);
        }
        return lines;
    }, []);

    useFrame(() => {
        if (linesRef.current) {
            linesRef.current.rotation.y -= 0.001;
        }
    });

    return (
        <group ref={linesRef}>
            {connections.map((points, i) => (
                <Line
                    key={i}
                    points={points}
                    color={i % 2 === 0 ? "#00c6ff" : "#a855f7"} // Blue and Purple arcs
                    transparent
                    opacity={0.3}
                    lineWidth={1}
                />
            ))}
        </group>
    );
}

// --- PERFORMANCE MATRIX COMPONENT --- //
const PerformanceMatrix = () => {
    const [hovered, setHovered] = useState<string | null>(null);

    const data = [
        { name: "SoundTekAI", latency: 98, accuracy: 99.2, color: "#00c6ff", primary: true },
        { name: "Legacy A", latency: 500, accuracy: 85, color: "#4b5563" },
        { name: "Legacy B", latency: 620, accuracy: 82, color: "#4b5563" },
        { name: "Cloud C", latency: 450, accuracy: 88, color: "#4b5563" },
        { name: "Cloud D", latency: 280, accuracy: 91, color: "#4b5563" },
    ];

    return (
        <section className="relative py-32 bg-[#020202] overflow-hidden border-t border-white/5">
            <div className="container mx-auto max-w-7xl px-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-24">
                    <div>
                        <h2 className="text-4xl font-bold tracking-tight text-white mb-2">Performance Benchmark</h2>
                        <p className="text-gray-500 font-light">Latency vs. Accuracy Analysis (2025)</p>
                    </div>
                    <div className="flex gap-8 text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-6 md:mt-0">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#00c6ff] shadow-[0_0_10px_#00c6ff]" />
                            SoundTekAI
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gray-600" />
                            Industry Avg
                        </div>
                    </div>
                </div>

                {/* HUD Chart Container */}
                <div className="relative aspect-[16/9] md:aspect-[21/9] bg-[#050508] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">

                    {/* Grid Lines */}
                    <div className="absolute inset-0 grid grid-cols-[repeat(10,minmax(0,1fr))] grid-rows-[repeat(6,minmax(0,1fr))]">
                        {[...Array(60)].map((_, i) => (
                            <div key={i} className="border-r border-b border-white/[0.03]" />
                        ))}
                    </div>

                    {/* Glowing Axis Lines */}
                    <div className="absolute left-10 top-10 bottom-10 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
                    <div className="absolute bottom-10 left-10 right-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                    {/* Axis Labels */}
                    <div className="absolute left-12 top-6 text-[10px] text-gray-500 font-mono tracking-widest">ACCURACY ↑</div>
                    <div className="absolute right-6 bottom-12 text-[10px] text-gray-500 font-mono tracking-widest">LATENCY (Lower is better) →</div>

                    {/* Plot Area */}
                    <div className="absolute inset-x-10 inset-y-10">
                        {data.map((item, i) => {
                            // X-Axis: Latency (Reverse). 1000ms -> 0%, 0ms -> 100%
                            const x = ((1000 - item.latency) / 1000) * 100;
                            // Y-Axis: Accuracy. 80% -> 0%, 100% -> 100%
                            const y = ((item.accuracy - 80) / 20) * 100;

                            const isPrimary = item.primary;
                            const isHovered = hovered === item.name;

                            return (
                                <motion.div
                                    key={item.name}
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1, duration: 0.5, type: 'spring' }}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                                    style={{ left: `${x}%`, bottom: `${y}%` }}
                                    onMouseEnter={() => setHovered(item.name)}
                                    onMouseLeave={() => setHovered(null)}
                                >
                                    {/* The Dot */}
                                    <div className={`relative flex items-center justify-center transition-all duration-300
                                        ${isPrimary ? 'w-4 h-4' : 'w-3 h-3'}
                                        ${isHovered ? 'scale-125' : 'scale-100'}
                                    `}>
                                        <div className={`w-full h-full rounded-full transition-colors duration-300
                                            ${isPrimary ? 'bg-[#00c6ff] shadow-[0_0_20px_#00c6ff]' : 'bg-gray-600 group-hover:bg-gray-400'}
                                        `} />

                                        {/* Ripple for Primary */}
                                        {isPrimary && <div className="absolute inset-0 bg-[#00c6ff] rounded-full animate-ping opacity-50" />}
                                    </div>

                                    {/* Tooltip */}
                                    <AnimatePresence>
                                        {(isHovered || isPrimary) && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: -10 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-[#111] border border-white/20 rounded-md shadow-xl whitespace-nowrap z-30 pointer-events-none backdrop-blur-md`}
                                            >
                                                <div className={`text-xs font-bold mb-1 ${isPrimary ? 'text-[#00c6ff]' : 'text-gray-300'}`}>
                                                    {item.name}
                                                </div>
                                                <div className="flex gap-3 text-[10px] font-mono text-gray-500">
                                                    <span>{item.latency}ms</span>
                                                    <span>{item.accuracy}%</span>
                                                </div>
                                                {/* Connector Arrow */}
                                                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-4 border-transparent border-t-[#111]" />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
};

export { GlobalInfrastructure, PerformanceMatrix };
