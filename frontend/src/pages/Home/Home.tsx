import Navbar from "../../components/navbar/Navbar";
import Hero from "../../components/hero/Hero";
import Features from "../../components/sections/Features";
import HowItWorks from "../../components/sections/HowItWorks";
import TemplatesSection from "../../components/sections/TemplatesSection";
import WhyVisionAI from "../../components/sections/WhyVisionAI";
import FinalCTA from "../../components/sections/FinalCTA";
import Footer from "../../components/footer/Footer";

const Home = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      {/* Navigation */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Features Section */}
        <Features />

        {/* How It Works Section */}
        <HowItWorks />

        {/* AI Video Templates */}
        <TemplatesSection />

        {/* Why Vision AI */}
        <WhyVisionAI />

        {/* Final Call To Action */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;

