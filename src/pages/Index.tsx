import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import StackSection from "@/components/StackSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import GearsBackground from "@/components/GearsBackground";
import EasterEgg from "@/components/EasterEgg";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <GearsBackground />
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <StackSection />
        <ContactSection />
      </main>
      <Footer />
      <EasterEgg />
    </div>
  );
};

export default Index;
