import HeroSection from "../components/marketing/HeroSection";
import FeaturesSection from "../components/marketing/FeaturesSection";
import AIToolsSection from "../components/marketing/AIToolsSection";
import PricingSection from "../components/marketing/PricingSection";

function LandingPage() {
  return (
    <div className="bg-[#06030D] text-white">
      <HeroSection />
<FeaturesSection />
<AIToolsSection />
<PricingSection />
    </div>
  );
}

export default LandingPage;