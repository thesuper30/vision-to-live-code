import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import TestimonialsSection from "@/components/TestimonialsSection";
import VideoTestimonialsSection from "@/components/VideoTestimonialsSection";
import heroImage from "@/assets/victory-celebration.jpg";

const SuccessStories = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={heroImage}
          headline="Success Stories"
          subtitle="Real riders. Real results. Hear from the Mad Rabbit community — stories of transformation, triumph, and track mastery."
          badge="REAL STORIES"
        />

        <TestimonialsSection />

        {/* CTA Buttons Section */}
        <section className="py-12 bg-racing-black">
          <div className="racing-container">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-sm uppercase px-8 py-4 rounded-xl hover:bg-racing-gold/90 transition-colors"
              >
                Explore Upcoming Events
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-heading font-bold text-sm uppercase px-8 py-4 rounded-xl hover:bg-white/10 transition-colors"
              >
                View Our Programs
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <VideoTestimonialsSection />
      </main>
      <Footer />
    </div>
  );
};

export default SuccessStories;
