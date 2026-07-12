import Navbar from "../layout/Navbar";
import Container from "../ui/Container";
import HeroBackground from "./hero/HeroBackground";
import HeroContent from "./hero/HeroContent";
import HeroDashboard from "./hero/HeroDashboard";

function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      <HeroBackground />

      <div className="relative z-20">
        <Navbar />

        <Container>
          <div className="grid min-h-[calc(100vh-90px)] items-center gap-16 lg:grid-cols-2">
            <HeroContent />
            <HeroDashboard />
          </div>
        </Container>
      </div>

    </section>
  );
}

export default HeroSection;