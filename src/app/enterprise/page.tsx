import Link from "next/link";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Building2, Users, Shield, Headphones, ArrowRight, Check } from "lucide-react";

export default function EnterprisePage() {
    const features = [
        {
            icon: <Shield className="w-6 h-6" />,
            title: "Enterprise Security",
            description: "SOC 2 Type II, HIPAA, and GDPR compliant with end-to-end encryption"
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "Dedicated Support",
            description: "24/7 engineering support with dedicated Slack channels and solution architects"
        },
        {
            icon: <Building2 className="w-6 h-6" />,
            title: "Custom Deployment",
            description: "On-premise, private cloud, or hybrid deployment options"
        },
        {
            icon: <Headphones className="w-6 h-6" />,
            title: "Custom Models",
            description: "Fine-tune models on your proprietary data for industry-leading accuracy"
        }
    ];

    const benefits = [
        "Custom SLA guarantees (99.999% uptime)",
        "Unlimited API requests",
        "Priority feature requests",
        "Dedicated account manager",
        "Custom contract terms",
        "Volume discounts",
        "Advanced analytics & reporting",
        "White-glove onboarding"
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
                                <Building2 className="w-3 h-3" />
                                Enterprise Solutions
                            </div>

                            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                                Voice AI for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c6ff] to-cyan-300">Enterprise</span>
                            </h1>

                            <p className="text-xl text-gray-400 mb-8 font-light leading-relaxed">
                                Deploy mission-critical voice AI at scale with enterprise-grade security, dedicated support, and custom SLAs.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link href="/contact" className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-[#00c6ff] transition-all duration-300 flex items-center justify-center gap-2">
                                    Contact Sales
                                    <ArrowRight className="w-4 h-4" />
                                </Link>

                            </div>
                        </div>

                        <div className="relative">
                            <div className="p-8 bg-[#050508] border border-white/10 rounded-2xl">
                                <h3 className="text-xl font-bold text-white mb-6">Trusted by Industry Leaders</h3>
                                <div className="space-y-4">
                                    {["Fortune 500 Companies", "Healthcare Providers", "Financial Institutions", "Government Agencies"].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 text-gray-300">
                                            <Check className="w-5 h-5 text-[#00c6ff]" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="relative py-24 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <h2 className="text-4xl font-bold text-white text-center mb-16">
                        Enterprise-Grade Features
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {features.map((feature, idx) => (
                            <div
                                key={idx}
                                className="p-8 bg-[#050508] border border-white/10 rounded-2xl hover:border-[#00c6ff] transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-lg bg-[#00c6ff]/10 border border-[#00c6ff]/20 flex items-center justify-center mb-6 text-[#00c6ff] group-hover:bg-[#00c6ff]/20 transition-all">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="relative py-24 bg-[#020202]">
                <div className="container mx-auto max-w-7xl px-6">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-bold text-white text-center mb-16">
                            What's Included
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {benefits.map((benefit, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-[#00c6ff] flex-shrink-0 mt-1" />
                                    <span className="text-gray-300">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>



            <Footer />
        </div>
    );
}
