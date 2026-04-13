import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import ProgramFAQSection from "@/components/ProgramFAQSection";
import ProgramGalleryPreview from "@/components/program/ProgramGalleryPreview";
import ProgramBlogPreview from "@/components/program/ProgramBlogPreview";
import DynamicSubNav from "@/components/DynamicSubNav";
import WhatToWatch from "@/components/WhatToWatch";
import Documentaries from "@/components/Documentaries";
import { Link } from "react-router-dom";
import { ArrowRight, Bike, Users, Megaphone, Shirt, Flag, Camera, Briefcase, Quote } from "lucide-react";
import trackHero from "@/assets/track-mmrt.jpg";
import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";
import courseGallery6 from "@/assets/course-gallery-6.jpg";

import tvsRacingLogo from "@/assets/logos/tvs-racing.png";
import mrfTyresLogo from "@/assets/logos/mrf-tyres.jpg";
import motulLogo from "@/assets/logos/motul.png";
import akrapovicLogo from "@/assets/logos/akrapovic.png";
import daineseLogo from "@/assets/logos/dainese.png";
import goproLogo from "@/assets/logos/gopro.png";
import raceDynamicsLogo from "@/assets/logos/race-dynamics.png";
import kariSpeedwayLogo from "@/assets/logos/kari-speedway.png";
import pirelliLogo from "@/assets/logos/pirelli.png";
import alpinestarsLogo from "@/assets/logos/alpinestars.jpg";

const partners = [
  { name: "TVS Racing", logo: tvsRacingLogo, type: "Title Sponsor" },
  { name: "MRF Tyres", logo: mrfTyresLogo, type: "Technical Partner" },
  { name: "Motul", logo: motulLogo, type: "Technical Partner" },
  { name: "Alpinestars", logo: alpinestarsLogo, type: "Gear Partner" },
  { name: "Pirelli", logo: pirelliLogo, type: "Technical Partner" },
  { name: "Akrapovic", logo: akrapovicLogo, type: "Technical Partner" },
  { name: "Dainese", logo: daineseLogo, type: "Gear Partner" },
  { name: "GoPro", logo: goproLogo, type: "Media Partner" },
  { name: "Race Dynamics", logo: raceDynamicsLogo, type: "Technical Partner" },
  { name: "Kari Speedway", logo: kariSpeedwayLogo, type: "Track Partner" },
];

const whyChooseUs = [
  { icon: Bike, title: "High Visibility", description: "High visibility at race tracks and academy events with strong association with speed, performance, and precision." },
  { icon: Users, title: "Premium Audience", description: "Direct access to youth and premium motorcycling audience through authentic engagement and real experiences." },
  { icon: Megaphone, title: "Premium Positioning", description: "Premium brand positioning within motorsports with consistent digital impressions via content ecosystem." },
];

const categories = [
  { icon: Shirt, title: "Bike & Rider Branding", description: "Fairings, tank, visor, helmets, and racing suits branding." },
  { icon: Flag, title: "Team & Trackside Presence", description: "Pit crew uniforms, garage branding, banners, and standees." },
  { icon: Camera, title: "Digital Exposure", description: "Logo placement in all content, sponsored posts, reels, YouTube features, and rider journey storytelling." },
  { icon: Briefcase, title: "Academy & Events", description: "Infrastructure branding, track days, academy sessions, and workshop exposure." },
];

const partnerTestimonials = [
  { quote: "Partnering with Mad Rabbit Racing gave us direct access to a highly engaged motorsport community.", name: "Racing Gear Co.", role: "Gear Partner" },
  { quote: "Our association with Mad Rabbit has strengthened our positioning in the Indian motorsport market.", name: "Circuit India", role: "Track Partner" },
  { quote: "The co-branded events we've run with Mad Rabbit have delivered outstanding ROI.", name: "RiderTech", role: "Technology Partner" },
];

const actionImages = [courseGallery1, courseGallery2, courseGallery3];
const galleryPreviewImages = [
  { src: courseGallery1, caption: "Partner branding at track events" },
  { src: courseGallery2, caption: "Sponsored rider gear showcase" },
  { src: courseGallery3, caption: "Co-branded paddock setup" },
  { src: courseGallery4, caption: "Partnership activation day" },
  { src: courseGallery5, caption: "Sponsor banners on track" },
  { src: courseGallery6, caption: "Partner meet and greet" },
];

const partnerFAQs = [
  { title: "Partnership Basics", icon: "🤝", items: [
    { question: "What types of partnerships does Mad Rabbit Racing offer?", answer: "We offer Brand Sponsorship, Track Partnership, Equipment & Gear Partnership, Media Partnership, and Corporate Sponsorship opportunities." },
    { question: "Who can become a partner?", answer: "Any brand, organization, or individual aligned with motorsport, rider safety, performance, or lifestyle." },
  ]},
  { title: "Benefits", icon: "🏆", items: [
    { question: "What visibility will my brand get?", answer: "Partners receive logo placement at all events, digital presence across our social channels, website branding, on-site banners, and co-branded content." },
    { question: "Are there event-specific partnership opportunities?", answer: "Yes! We offer event-specific sponsorships for individual track days and championship rounds." },
  ]},
  { title: "Getting Started", icon: "🚀", items: [
    { question: "How do I apply to become a partner?", answer: "Simply fill out the partnership enquiry form on our 'Become a Partner' page." },
    { question: "How long does the partnership approval process take?", answer: "Typically 1-2 weeks from initial enquiry to partnership confirmation." },
  ]},
];

const Partners = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <MotoGPHero
          backgroundImage={trackHero}
          headline="Our Partners"
          subtitle="We ride alongside the best. Our partners share our passion for precision, performance, and the track."
          badge="PARTNERS"
        />

        <section className="py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-pre-heading mb-3">OUR NETWORK</p>
              <h2 className="text-white">Trusted <span className="text-racing-gold">Partners</span></h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {partners.map((p) => (
                <div key={p.name} className="bg-light-gray rounded-xl border border-white/[0.08] p-6 flex flex-col items-center text-center hover:border-racing-gold/30 transition-all">
                  <div className="h-20 flex items-center justify-center mb-4">
                    <img src={p.logo} alt={p.name} className="h-16 w-auto max-w-[140px] object-contain rounded" />
                  </div>
                  <h4 className="font-heading font-bold text-white text-lg mb-1">{p.name}</h4>
                  <span className="text-xs font-medium text-racing-gold uppercase">{p.type}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="key-benefits" data-submenu-label="Key Benefits" className="py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-pre-heading mb-3">WHY PARTNER WITH US</p>
              <h2 className="text-white">Why Our Partners <span className="text-racing-gold">Choose Us</span></h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {whyChooseUs.map((item) => (
                <div key={item.title} className="racing-card text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-racing-gold/10 flex items-center justify-center"><item.icon className="w-7 h-7 text-racing-gold" /></div>
                  <h4 className="font-heading font-bold text-xl text-white mb-2">{item.title}</h4>
                  <p className="font-body text-steel-gray text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-dark-gray relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"><img src={trackHero} alt="" className="w-full h-full object-cover" /></div>
          <div className="racing-container relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-white mb-4">From the Paddock to the Podium — <span className="text-racing-gold">Our Partners Are With Us at Every Turn.</span></h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mb-10">
              {actionImages.map((img, i) => (
                <div key={i} className="aspect-[4/3] rounded-xl overflow-hidden">
                  <img src={img} alt={`Partnership in action ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link to="/become-a-partner" className="btn-primary">Become a Partner <ArrowRight className="w-5 h-5" /></Link>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-pre-heading mb-3">OPPORTUNITIES</p>
              <h2 className="text-white">Partnership <span className="text-racing-gold">Categories</span></h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((c) => (
                <div key={c.title} className="racing-card text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-racing-gold/10 flex items-center justify-center"><c.icon className="w-7 h-7 text-racing-gold" /></div>
                  <h4 className="font-heading font-bold text-lg text-white mb-2">{c.title}</h4>
                  <p className="font-body text-steel-gray text-sm">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <DynamicSubNav />
        <div id="partner-gallery" data-submenu-label="Gallery"><ProgramGalleryPreview images={galleryPreviewImages} /></div>
        <div id="partner-blogs" data-submenu-label="Blogs & Articles"><ProgramBlogPreview /></div>
        <div id="partner-testimonials" data-submenu-label="Testimonials">
          <section className="py-16 lg:py-24 bg-dark-gray">
            <div className="racing-container">
              <div className="text-center mb-14">
                <p className="text-pre-heading mb-3">TESTIMONIALS</p>
                <h2 className="text-white">What Our Partners <span className="text-racing-gold">Say</span></h2>
              </div>
              <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {partnerTestimonials.map((t) => (
                  <div key={t.name} className="bg-light-gray rounded-xl p-6 border border-white/[0.08]">
                    <Quote className="w-8 h-8 text-racing-gold/20 mb-3" />
                    <p className="font-body text-steel-gray text-sm leading-relaxed mb-6">"{t.quote}"</p>
                    <div><h4 className="font-heading font-semibold text-white text-sm">{t.name}</h4><p className="text-xs text-racing-gold">{t.role}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
        <div id="partner-faqs" data-submenu-label="FAQs"><ProgramFAQSection faqData={partnerFAQs} programName="partnerships" /></div>

        <WhatToWatch />
        <Documentaries />

        <section className="py-16 bg-racing-black">
          <div className="racing-container text-center">
            <h2 className="text-white mb-4">Ready to Ride <span className="text-racing-gold">With Us?</span></h2>
            <p className="font-body text-steel-gray max-w-xl mx-auto mb-8">Join our growing partner network.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#partner-faqs" className="inline-flex items-center justify-center gap-2 font-heading font-bold text-sm uppercase px-8 py-4 rounded-xl border-2 border-racing-gold text-racing-gold hover:bg-racing-gold/10 transition-colors">View Partner Benefits</a>
              <Link to="/become-a-partner" className="btn-primary">Become a Partner <ArrowRight className="w-5 h-5" /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Partners;
