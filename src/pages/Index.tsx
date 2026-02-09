import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProgramsSection from "@/components/ProgramsSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import CoachesSection from "@/components/CoachesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import UpcomingSessionSection from "@/components/UpcomingSessionSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <ProgramsSection />
        <WhyChooseSection />
        <CoachesSection />
        <TestimonialsSection />
        <UpcomingSessionSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
