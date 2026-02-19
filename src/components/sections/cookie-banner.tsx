"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cookie, ShieldCheck } from 'lucide-react';

export const CookieBanner = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const hasConsent = localStorage.getItem('cookieConsent');
        if (!hasConsent) {
            // Small delay to prevent layout shift or immediate popup on load
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookieConsent', 'true');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookieConsent', 'false');
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-md z-50 pointer-events-none"
                >
                    <div className="bg-[#0A0A0A] border border-white/10 rounded-xl p-5 shadow-2xl backdrop-blur-xl pointer-events-auto relative overflow-hidden">
                        {/* Glow effect */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                        <div className="flex items-start gap-4 reltive z-10">
                            <div className="bg-blue-500/10 p-2.5 rounded-lg shrink-0">
                                <Cookie className="w-6 h-6 text-blue-400" />
                            </div>

                            <div className="flex-1 space-y-3">
                                <div>
                                    <h3 className="text-white font-medium text-sm mb-1">
                                        We value your privacy
                                    </h3>
                                    <p className="text-gray-400 text-xs leading-relaxed">
                                        We use cookies to enhance your experience, analyze site usage, and assist in our marketing efforts.
                                        By clicking "Accept", you agree to the storing of cookies on your device.
                                    </p>
                                </div>

                                <div className="flex gap-2 pt-1">
                                    <button
                                        onClick={handleAccept}
                                        className="flex-1 bg-white text-black text-xs font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                        Accept
                                    </button>
                                    <button
                                        onClick={handleDecline}
                                        className="flex-1 bg-white/5 text-white text-xs font-semibold py-2 px-4 rounded-lg hover:bg-white/10 transition-colors border border-white/5"
                                    >
                                        Decline
                                    </button>
                                </div>

                                <div className="flex items-center gap-1.5 text-[10px] text-gray-500 hover:text-gray-400 transition-colors w-full justify-center pt-1 cursor-pointer">
                                    <ShieldCheck className="w-3 h-3" />
                                    <span>Privacy Policy</span>
                                </div>
                            </div>

                            <button
                                onClick={handleDecline}
                                className="text-gray-500 hover:text-white transition-colors p-1"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
