import HeroSection from "../components/marketing/HeroSection";
import FeaturesSection from "../components/marketing/FeaturesSection";
import AIToolsSection from "../components/marketing/AIToolsSection";
import PricingSection from "../components/marketing/PricingSection";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#06030D] text-white overflow-x-hidden">
      <HeroSection />

      <section id="features">
        <FeaturesSection />
      </section>

      <section id="tools">
        <AIToolsSection />
      </section>

      <section id="pricing">
        <PricingSection />
      </section>
    </div>
  );
}

export default LandingPage;