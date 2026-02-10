import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LogoMarquee from "@/components/LogoMarquee";
import ProgramsSection from "@/components/ProgramsSection";
import ProcessSection from "@/components/ProcessSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import CoachesSection from "@/components/CoachesSection";
import MagneticGallery from "@/components/MagneticGallery";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import GallerySection from "@/components/GallerySection";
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
        <LogoMarquee />
        <ProgramsSection />
        <ProcessSection />
        <WhyChooseSection />
        <CoachesSection />
        <VideoTestimonialsSection />
        <MagneticGallery />
        <TestimonialsSection />
        <UpcomingSessionSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
