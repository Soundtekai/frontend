import Link from "next/link";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { ArrowRight, Check, Zap, Shield, Globe, Cpu } from "lucide-react";

export default function PricingPage() {
    const plans = [
        {
            name: "Starter",
            price: "Free",
            description: "Perfect for testing and small projects",
            features: [
                "$200 free credits",
                "Pay-as-you-go after credits",
                "All models included",
                "Community support",
                "99.9% uptime SLA"
            ],
            cta: "Start Building",
            href: "https://app.soundtekai.com/",
            popular: false
        },
        {
            name: "Growth",
            price: "$49",
            period: "/month",
            description: "For growing teams and production apps",
            features: [
                "Everything in Starter",
                "$500 monthly credits included",
                "Priority support",
                "Custom model training",
                "99.99% uptime SLA",
                "Advanced analytics"
            ],
            cta: "Get Started",
            href: "https://buy.stripe.com/test_aFa4gA2H58uj57U0vYgEg00",
            popular: true
        },
        {
            name: "Enterprise",
            price: "Custom",
            description: "For large-scale deployments",
            features: [
                "Everything in Growth",
                "Custom pricing & contracts",
                "Dedicated support team",
                "On-premise deployment",
                "Custom SLA guarantees",
                "Advanced security features"
            ],
            cta: "Contact Sales",
            href: "/contact",
            popular: false
        }
    ];

    return (
        <div className="min-h-screen bg-[#020202]">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-32 pb-16 md:py-32 bg-[#020202] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,198,255,0.05),transparent_70%)]" />

                <div className="container mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
                    <div className="text-center mb-12 md:mb-20">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-xs font-mono text-[#00c6ff] mb-8">
                            <Zap className="w-3 h-3" />
                            Simple, Transparent Pricing
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                            Pay for what you <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">use.</span>
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light px-4">
                            Start free with $200 credits. Scale as you grow with transparent, usage-based pricing.
                        </p>
                    </div>

                    {/* Pricing Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 sm:px-0">
                        {plans.map((plan, idx) => (
                            <div
                                key={plan.name}
                                className={`relative p-6 sm:p-8 rounded-2xl border ${plan.popular
                                    ? 'bg-[#050508] border-[#00c6ff] shadow-[0_0_40px_rgba(0,198,255,0.2)]'
                                    : 'bg-[#050508] border-white/10'
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#00c6ff] text-black text-[10px] font-bold rounded-full">
                                        MOST POPULAR
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{plan.name}</h3>
                                    <p className="text-gray-400 text-xs sm:text-sm mb-6">{plan.description}</p>

                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl sm:text-5xl font-bold text-white">{plan.price}</span>
                                        {plan.period && <span className="text-gray-400">{plan.period}</span>}
                                    </div>
                                </div>

                                <ul className="space-y-3 sm:space-y-4 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-300">
                                            <Check className="w-5 h-5 text-[#00c6ff] flex-shrink-0 mt-0.5" />
                                            <span className="text-xs sm:text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href={plan.href}
                                    target={plan.href.startsWith('http') ? "_blank" : undefined}
                                    rel={plan.href.startsWith('http') ? "noopener noreferrer" : undefined}
                                    className={`block w-full text-center py-3 rounded-lg text-sm sm:text-base font-semibold transition-all duration-300 ${plan.popular
                                        ? 'bg-white text-black hover:bg-[#00c6ff]'
                                        : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                                        }`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        ))}
                    </div>

                    {/* Usage-Based Pricing */}
                    <div className="mt-20 md:mt-24 max-w-4xl mx-auto px-4 sm:px-0">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10 md:mb-12">
                            Usage-Based Pricing
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 bg-[#050508] border border-white/10 rounded-xl">
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Speech-to-Text</h3>
                                <p className="text-2xl sm:text-3xl font-bold text-[#00c6ff] mb-2">$0.0043</p>
                                <p className="text-gray-400 text-xs sm:text-sm">per minute</p>
                            </div>

                            <div className="p-6 bg-[#050508] border border-white/10 rounded-xl">
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Text-to-Speech</h3>
                                <p className="text-2xl sm:text-3xl font-bold text-[#00c6ff] mb-2">$0.015</p>
                                <p className="text-gray-400 text-xs sm:text-sm">per 1K characters</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
