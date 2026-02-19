import Header from "@/components/sections/header";
import HeroSection from "@/components/sections/hero";
import TrustBar from "@/components/sections/trust-bar";
import DemoConsole from "@/components/sections/demo-console";
import UnifiedAPI from "@/components/sections/unified-api";
import JourneyCards from "@/components/sections/journey-cards";
import { GlobalInfrastructure, PerformanceMatrix } from "@/components/sections/infrastructure-chart";
import SolutionsScale from "@/components/sections/solutions-scale";
import Testimonials from "@/components/sections/testimonials";
import BlogPreview from "@/components/sections/blog-preview";
import CtaFooterBanner from "@/components/sections/cta-footer-banner";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <TrustBar />
      <DemoConsole />
      <UnifiedAPI />
      <JourneyCards />
      <SolutionsScale />
      <Testimonials />
      <BlogPreview />
      <CtaFooterBanner />
      <Footer />
    </div>
  );
}
