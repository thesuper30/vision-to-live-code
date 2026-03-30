import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import DynamicSubNav from "@/components/DynamicSubNav";
import ResourcesGallery from "@/components/resources/ResourcesGallery";
import ResourcesBlog from "@/components/resources/ResourcesBlog";
import ResourcesTestimonials from "@/components/resources/ResourcesTestimonials";
import ResourcesFAQ from "@/components/resources/ResourcesFAQ";
import ResourcesSafety from "@/components/resources/ResourcesSafety";
import WhatToWatch from "@/components/WhatToWatch";
import Documentaries from "@/components/Documentaries";
import { Mail } from "lucide-react";
import trackHero from "@/assets/track-hero.jpg";

const Resources = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={trackHero}
          headline="Resources & Media"
          subtitle="Gallery, blogs, success stories, FAQs, and safety guidelines — everything you need to know about Mad Rabbit Racing."
          badge="RESOURCES"
        />
        <DynamicSubNav />
        <div id="gallery" data-submenu-label="Gallery"><ResourcesGallery /></div>
        <div id="blog" data-submenu-label="Blog"><ResourcesBlog /></div>
        <div id="testimonials" data-submenu-label="Testimonials"><ResourcesTestimonials /></div>
        <div id="faq" data-submenu-label="FAQ"><ResourcesFAQ /></div>
        <div id="safety-guidelines" data-submenu-label="Safety"><ResourcesSafety /></div>
        <WhatToWatch />
        <Documentaries />

        {/* Newsletter Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-dark-gray via-light-gray to-dark-gray relative overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-cyan/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />
          <div className="racing-container relative z-10 text-center max-w-2xl mx-auto">
            <Mail className="w-10 h-10 text-racing-gold mx-auto mb-4" />
            <h2 className="text-white mb-4">Subscribe for Racing Tips & Updates</h2>
            <p className="font-body text-steel-gray mb-8">
              Get expert racing tips, upcoming batch announcements, and exclusive offers delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="Enter your email" className="premium-input flex-1" />
              <button className="btn-primary whitespace-nowrap">Subscribe</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Resources;
