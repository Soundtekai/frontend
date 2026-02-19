"use client";

import React from 'react';
import { Twitter, Youtube, Facebook, Linkedin } from 'lucide-react';

const PinterestIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="0"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.399.165-1.493-.69-2.433-2.864-2.433-4.583 0-3.725 2.705-7.149 7.824-7.149 4.104 0 6.792 2.93 6.792 6.809 0 4.056-2.555 7.327-6.104 7.327-1.196 0-2.315-.619-2.697-1.353 0 0-.589 2.253-.734 2.808-.266 1.018-.991 2.298-1.487 3.012a6.47 6.47 0 0 1-5.18 2.651c.068-.696.143-1.674.143-2.678 0-1.35.486-3.87.486-3.87z"
    />
  </svg>
);

/**
 * Footer Component
 * 
 * Pixel-perfect clone of the Deepgram site footer.
 * Features:
 * - Brand logo and social links
 * - Newsletter subscription form
 * - Comprehensive 6-column site map
 * - Legal links and copyright
 */

const footerLinks = [
  {
    title: 'Product',
    links: [
      { label: 'Speech to Text', href: '/products/speech-to-text' },
      { label: 'Text to Speech', href: '/products/text-to-speech' },
      { label: 'Voice Agents', href: '/products/voice-agents' },
      { label: 'Intelligence', href: '/products/intelligence' },
    ],
  },

  {
    title: 'Developers',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'API Reference', href: '/docs/api-reference' },
      { label: 'SDKs & Tools', href: '/sdks' },
      { label: 'Status Page', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

const socialIcons = [
  { icon: Twitter, href: 'https://x.com/soundtekai', label: 'X' },
  { icon: Youtube, href: 'https://www.youtube.com/@SoundTekAI-u1r', label: 'YouTube' },
  { icon: Facebook, href: 'https://www.facebook.com/soundtekai/', label: 'Facebook' },
  { icon: PinterestIcon, href: 'https://www.pinterest.com/SoundTek_Intelligence/', label: 'Pinterest' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/soundtek-intelligence/', label: 'LinkedIn' },
];

const Footer = () => {
  return (
    <footer className="w-full bg-[#020202] border-t border-white/5 pt-24 pb-12 overflow-hidden relative">

      <div className="container mx-auto px-6 max-w-7xl relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-24">

          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="SoundTekAI Logo"
                className="h-16 md:h-24 w-auto"
              />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs px-2 sm:px-0">
              A GPU-accelerated neural platform that unifies STT, TTS, and LLM pipelines for scalable, enterprise-grade Voice AI.
            </p>
            <div className="flex gap-4 px-2 sm:px-0">
              {socialIcons.map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-400 transition-colors">
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((section) => (
            <div key={section.title} className="flex flex-col gap-4 px-2 sm:px-0">
              <h4 className="text-sm font-semibold text-white tracking-wider uppercase">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-gray-500 hover:text-blue-400 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} SoundTekAI Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/privacy-policy" className="text-xs text-gray-600 hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms-of-service" className="text-xs text-gray-600 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Giant Watermark */}
      <div className="absolute bottom-[-2%] left-1/2 -translate-x-1/2 text-[15vw] font-bold text-white/[0.02] pointer-events-none select-none tracking-tighter leading-none whitespace-nowrap overflow-hidden w-full text-center">
        SOUNDTEK
      </div>
    </footer>
  );
};

export default Footer;