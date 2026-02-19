"use client";

import React, { useState, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { Search, ChevronDown, Menu, X, Mic, Volume2, BrainCircuit, Sparkles, BookOpen, Code2, Rocket, Users, Building2, Headphones, FileText, Github, Zap } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/" && pathname !== "/") return false;
    return pathname === path || pathname?.startsWith(path + "/");
  };

  const isSectionActive = (label: string) => {
    // Check if any child item is active
    const section = dropdownContent[label as keyof typeof dropdownContent];
    if (!section) return false;
    return section.items.some(item => isActive(item.href));
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  interface DropdownItem {
    icon: React.ReactNode;
    title: string;
    description: string;
    href: string;
    badge?: string;
  }

  const dropdownContent: Record<string, { items: DropdownItem[] }> = {
    Products: {
      items: [
        {
          icon: <Sparkles className="w-5 h-5" />,
          title: "AudioTensor",
          description: "GPU-accelerated AI platform for voice",
          href: "/products/audio-tensor",
          badge: "Featured"
        },
        {
          icon: <Mic className="w-5 h-5" />,
          title: "Speech-to-Text",
          description: "Real-time transcription with 99% accuracy",
          href: "/products/speech-to-text",
          badge: "Popular"
        },
        {
          icon: <Volume2 className="w-5 h-5" />,
          title: "Text-to-Speech",
          description: "Natural voice synthesis in 40+ languages",
          href: "/products/text-to-speech"
        },
        {
          icon: <BrainCircuit className="w-5 h-5" />,
          title: "Voice Agents",
          description: "Build conversational AI assistants",
          href: "/products/voice-agents",
          badge: "New"
        },
        {
          icon: <BrainCircuit className="w-5 h-5" />,
          title: "Intelligence",
          description: "Sentiment analysis & entity extraction",
          href: "/products/intelligence"
        }
      ]
    },

    Resources: {
      items: [
        {
          icon: <BookOpen className="w-5 h-5" />,
          title: "Documentation",
          description: "Complete guides and tutorials",
          href: "/docs"
        },
        {
          icon: <Code2 className="w-5 h-5" />,
          title: "API Reference",
          description: "Detailed API documentation",
          href: "/docs/api-reference"
        },
        {
          icon: <FileText className="w-5 h-5" />,
          title: "Blog",
          description: "Latest news and insights",
          href: "/blog"
        },

      ]
    },
    Devs: {
      items: [
        {
          icon: <Rocket className="w-5 h-5" />,
          title: "Quick Start",
          description: "Get started in 5 minutes",
          href: "/docs/quickstart",
          badge: "Start Here"
        },
        {
          icon: <Code2 className="w-5 h-5" />,
          title: "SDKs & Libraries",
          description: "Python, Node.js, Go, and more",
          href: "/sdks"
        },
        {
          icon: <Zap className="w-5 h-5" />,
          title: "Playground",
          description: "Test APIs in your browser",
          href: "/playground"
        },

      ]
    }
  };

  const allSearchItems = useMemo(() => {
    const items: DropdownItem[] = [];
    Object.values(dropdownContent).forEach(section => {
      items.push(...section.items);
    });
    return items;
  }, []);

  const filteredSearchItems = useMemo(() => {
    if (!searchQuery) return [];
    return allSearchItems.filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, allSearchItems]);

  const navItems = [
    { label: "Home", href: "/", hasDropdown: false },
    { label: "Products", hasDropdown: true },

    { label: "Resources", hasDropdown: true },
    { label: "Devs", hasDropdown: true },
    { label: "Enterprise", href: "/enterprise" },
    { label: "Pricing", href: "/pricing" },
  ];

  return (
    <>
      {/* Header/Navbar */}
      <header
        id="header"
        className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${isScrolled
          ? "h-16 bg-black/80 backdrop-blur-md border-white/10"
          : "h-[72px] xl:h-[84px] bg-[#0b0b0d] border-transparent"
          }`}
      >
        <div className="mx-auto h-full w-full max-w-[1440px] px-4 sm:px-8">
          <div className="relative flex h-full w-full items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="block group">
                <img
                  src="/logo.png"
                  alt="SoundTekAI Logo"
                  className={`${isScrolled ? 'h-10 sm:h-12' : 'h-12 sm:h-16'} w-auto group-hover:scale-105 transition-all duration-300 drop-shadow-lg`}
                />
              </a>
            </div>

            <div className="flex flex-row items-center gap-14">
              {/* Desktop Navigation */}
              <nav className="hidden xl:block">
                <ul className="flex items-center gap-5">
                  {navItems.map((item) => (
                    <li
                      key={item.label}
                      className="relative group"
                      onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      {item.hasDropdown ? (
                        <>
                          <button
                            className={`flex items-center gap-1 text-[14px] font-medium transition-colors duration-200 ${isSectionActive(item.label) ? "text-[#00c6ff]" : "text-white hover:text-[#00c6ff]"
                              }`}
                          >
                            {item.label}
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                          </button>

                          {/* Dropdown Menu */}
                          {activeDropdown === item.label && (
                            <div className="absolute top-full left-0 pt-4 w-[480px] animate-in fade-in slide-in-from-top-2 duration-200">
                              <div className="bg-[#0A0A0A] border border-white/10 rounded-xl shadow-2xl backdrop-blur-xl overflow-hidden">
                                {/* Gradient Border Effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#00c6ff]/10 to-transparent pointer-events-none" />

                                <div className="relative p-4">
                                  <div className="grid grid-cols-1 gap-2">
                                    {dropdownContent[item.label as keyof typeof dropdownContent].items.map((dropItem, idx) => (
                                      <a
                                        key={idx}
                                        href={dropItem.href}
                                        className={`group/item flex items-start gap-4 p-4 rounded-lg hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-white/10 ${isActive(dropItem.href) ? "bg-white/5 border-white/10" : ""
                                          }`}
                                      >
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all flex-shrink-0 ${isActive(dropItem.href)
                                          ? "bg-[#00c6ff]/20 text-[#00c6ff] border border-[#00c6ff]/30"
                                          : "bg-[#00c6ff]/10 border border-[#00c6ff]/20 text-[#00c6ff] group-hover/item:bg-[#00c6ff]/20"
                                          }`}>
                                          {dropItem.icon}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                          <div className="flex items-center gap-2 mb-1">
                                            <h3 className={`text-sm font-semibold transition-colors ${isActive(dropItem.href) ? "text-[#00c6ff]" : "text-white group-hover/item:text-[#00c6ff]"
                                              }`}>
                                              {dropItem.title}
                                            </h3>
                                            {dropItem.badge && (
                                              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#00c6ff]/20 text-[#00c6ff] border border-[#00c6ff]/30">
                                                {dropItem.badge}
                                              </span>
                                            )}
                                          </div>
                                          <p className={`text-xs transition-colors ${isActive(dropItem.href) ? "text-gray-300" : "text-gray-400 group-hover/item:text-gray-300"
                                            }`}>
                                            {dropItem.description}
                                          </p>
                                        </div>
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </>
                      ) : (
                        <a
                          href={item.href}
                          className={`text-[14px] font-medium transition-colors duration-200 ${isActive(item.href || "") ? "text-[#00c6ff]" : "text-white hover:text-[#00c6ff]"
                            }`}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4 xl:gap-6">
              {/* Search */}
              <button
                className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#1e1e20] border border-[#1e1e20] text-[#a1a1aa] hover:border-[#52525b] transition-all group"
                aria-label="Search"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="w-4 h-4" />
                <span className="text-sm font-medium hidden sm:inline-block">Search</span>
                <kbd className="hidden lg:flex items-center gap-1 px-1.5 py-0.5 ml-2 border border-[#52525b] rounded text-[10px] font-sans">
                  ⌘K
                </kbd>
              </button>

              {/* Search Modal */}
              {searchOpen && (
                <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-start justify-center pt-24 px-4" onClick={() => setSearchOpen(false)}>
                  <div
                    className="w-full max-w-2xl bg-[#0b0b0d] border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center px-4 border-b border-white/5">
                      <Search className="w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        autoFocus
                        placeholder="Search documentation, products, and more..."
                        className="w-full h-14 bg-transparent border-none focus:ring-0 text-white placeholder-gray-500 px-4"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <button onClick={() => setSearchOpen(false)} className="p-2 hover:bg-white/5 rounded-lg">
                        <span className="sr-only">Close</span>
                        <kbd className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-gray-400">ESC</kbd>
                      </button>
                    </div>

                    <div className="max-h-[60vh] overflow-y-auto p-2">
                      {searchQuery ? (
                        filteredSearchItems.length > 0 ? (
                          <div className="space-y-1">
                            {filteredSearchItems.map((item, idx) => (
                              <a
                                key={idx}
                                href={item.href}
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group"
                                onClick={() => setSearchOpen(false)}
                              >
                                <div className="w-8 h-8 rounded bg-[#00c6ff]/10 flex items-center justify-center text-[#00c6ff]">
                                  {item.icon}
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-white group-hover:text-[#00c6ff] transition-colors">
                                    {item.title}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    {item.description}
                                  </div>
                                </div>
                              </a>
                            ))}
                          </div>
                        ) : (
                          <div className="py-12 text-center text-gray-500">
                            No results found for "{searchQuery}"
                          </div>
                        )
                      ) : (
                        <div className="py-12 text-center text-gray-500 text-sm">
                          Type to search...
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="hidden xl:flex items-center gap-4">
                <div className="flex items-center gap-3 h-9">
                  <a
                    href="/contact"
                    className="relative px-5 h-full flex items-center justify-center text-[14px] font-semibold text-white rounded-[4px] border border-transparent 
                  [background:linear-gradient(#000,#000)_padding-box,linear-gradient(to_right,#00c6ff,#0072ff)_border-box] 
                  hover:bg-[linear-gradient(to_right,#00c6ff,#0072ff)] hover:text-black transition-all duration-300 whitespace-nowrap"
                  >
                    Contact Us
                  </a>
                  <span className="w-px h-full bg-white/10"></span>
                </div>

                <div className="flex items-center gap-3 h-9">
                  <a
                    href="https://app.soundtekai.com/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 h-full flex items-center justify-center text-[14px] font-semibold text-white bg-[#0b0b0d] border border-white/20 rounded-[4px] 
                  hover:bg-gradient-to-r hover:from-[#00c6ff] hover:to-[#0072ff] hover:text-black hover:border-transparent transition-all duration-300 whitespace-nowrap"
                  >
                    Log In
                  </a>
                </div>

              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 text-white"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-[72px] bg-black z-50 overflow-y-auto xl:hidden border-t border-white/10 pb-20">
            <nav className="flex flex-col p-6 space-y-2">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-white/5 last:border-0">
                  <div
                    className="flex items-center justify-between text-lg font-medium text-white py-4 cursor-pointer"
                    onClick={() => {
                      if (item.hasDropdown) {
                        setMobileExpanded(mobileExpanded === item.label ? null : item.label);
                      } else if (item.href) {
                        window.location.href = item.href;
                      }
                    }}
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-300 ${mobileExpanded === item.label ? 'rotate-180' : ''}`}
                      />
                    )}
                  </div>

                  {/* Mobile Dropdown Content */}
                  {item.hasDropdown && mobileExpanded === item.label && (
                    <div className="pb-4 pl-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
                      {dropdownContent[item.label as keyof typeof dropdownContent]?.items.map((dropItem, idx) => (
                        <a
                          key={idx}
                          href={dropItem.href}
                          className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
                        >
                          <div className="text-[#00c6ff] opacity-80">
                            {dropItem.icon}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-white flex items-center gap-2">
                              {dropItem.title}
                              {dropItem.badge && (
                                <span className="px-1.5 py-0.5 text-[10px] bg-[#00c6ff]/10 text-[#00c6ff] rounded border border-[#00c6ff]/20">
                                  {dropItem.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-400 mt-0.5">{dropItem.description}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-4 pt-6">
                <a
                  href="/contact"
                  className="w-full h-12 flex items-center justify-center rounded-[4px] border border-white/20 text-white font-semibold hover:bg-white/5 transition-colors"
                >
                  Contact Us
                </a>
                <a
                  href="https://app.soundtekai.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-12 flex items-center justify-center rounded-[4px] bg-[#0b0b0d] border border-white/20 text-white font-semibold hover:border-[#00c6ff]/50 transition-colors"
                >
                  Log In
                </a>
              </div>
            </nav>
          </div>
        )}
      </header >
    </>
  );
};

export default Header;