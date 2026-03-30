import Navbar from "@/components/Navbar";
import MotoGPHero from "@/components/MotoGPHero";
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
import PageFAQSection from "@/components/PageFAQSection";
import HallOfFame from "@/components/HallOfFame";
import WhatToWatch from "@/components/WhatToWatch";
import Documentaries from "@/components/Documentaries";
import heroImage from "@/assets/hero-new.jpg";

const homeFaqs = [
  { question: "What is Mad Rabbit Racing?", answer: "Mad Rabbit Racing is India's premier motorcycle track racing academy. We offer professional training programs from beginner to advanced levels, helping riders develop their skills in a safe, controlled environment on professional racing circuits." },
  { question: "Who are the programs suitable for?", answer: "Our programs are suitable for everyone — from complete beginners with no track experience to advanced riders looking to refine their skills. We have structured programs for every skill level." },
  { question: "Do I need my own motorcycle?", answer: "No! For most programs, we provide track-ready motorcycles as part of the package. For Open Track Days, you'll need to bring your own bike." },
  { question: "Where are the training sessions held?", answer: "Training sessions are held at professional racing circuits across India, including tracks in Bengaluru, Kari Speedway, and other premier venues." },
  { question: "How do I enroll in a program?", answer: "You can enquire through the lead form on any program page, contact us directly, or visit our Events page to see upcoming sessions and register." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={heroImage}
          backgroundVideo="/videos/hero-video.mp4"
          headline="Premier Motorcycle Racing Academy & Training in India"
          subtitle="Certified professional training from your first lap to championship podiums. 2,500+ riders trained by national champion coaches."
          ctaButtons={[
            { label: "Book Your Session", to: "/contact", primary: true },
            { label: "Upcoming Events", to: "/events" },
          ]}
          showTabs
          showEnrollingBadge
        />
        <ProgramsSection />
        <FounderSection />
        <ProcessSection />
        <WhyChooseSection />
        <EventsListSection />
        <CoachesSection />
        <VideoTestimonialsSection />
        <MagneticGallery />
        <TestimonialsSection />
        <HallOfFame />
        <WhatToWatch />
        <Documentaries />
        <LogoMarquee />
        <PageFAQSection faqs={homeFaqs} title="Common questions about Mad Rabbit Racing" />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
