import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

import ProgramsSection from "@/components/ProgramsSection";
import FounderSection from "@/components/FounderSection";
import ProcessSection from "@/components/ProcessSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import CoachesSection from "@/components/CoachesSection";
import MagneticGallery from "@/components/MagneticGallery";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import EventsListSection from "@/components/EventsListSection";
import UpcomingSessionSection from "@/components/UpcomingSessionSection";
import LogoMarquee from "@/components/LogoMarquee";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        
        <ProgramsSection />
        <FounderSection />
        <ProcessSection />
        <WhyChooseSection />
        <CoachesSection />
        <VideoTestimonialsSection />
        <MagneticGallery />
        <TestimonialsSection />
        <EventsListSection />
        <UpcomingSessionSection />
        <LogoMarquee />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
