import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramFAQSection from "@/components/ProgramFAQSection";
import ProgramGalleryPreview from "@/components/program/ProgramGalleryPreview";
import ProgramBlogPreview from "@/components/program/ProgramBlogPreview";
import DynamicSubNav from "@/components/DynamicSubNav";
import PartnershipOpportunities from "@/components/partner/PartnershipOpportunities";
import PartnershipTiers from "@/components/partner/PartnershipTiers";
import PartnerMediaShowcase from "@/components/partner/PartnerMediaShowcase";
import { ArrowRight, Eye, Users, Globe, Award, Quote } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";
import courseGallery6 from "@/assets/course-gallery-6.jpg";

const partnerLogos = [
  { name: "TVS Racing", logo: tvsRacingLogo, className: "h-20 max-w-[160px]" },
  { name: "MRF Tyres", logo: mrfTyresLogo },
  { name: "Motul", logo: motulLogo },
  { name: "Alpinestars", logo: alpinestarsLogo },
  { name: "Pirelli", logo: pirelliLogo },
  { name: "Akrapovic", logo: akrapovicLogo },
  { name: "Dainese", logo: daineseLogo },
  { name: "GoPro", logo: goproLogo },
  { name: "Race Dynamics", logo: raceDynamicsLogo },
  { name: "Kari Speedway", logo: kariSpeedwayLogo },
];

const partnershipTypes = [
  "Title Sponsorship",
  "Powered By Sponsorship",
  "Silver Tier Sponsorship",
  "Bronze Tier Sponsorship",
  "Others",
];

const benefits = [
  { icon: Eye, title: "High Visibility", description: "High visibility at race tracks and academy events with strong association with speed, performance, and precision." },
  { icon: Users, title: "Premium Audience Access", description: "Direct access to youth and premium motorcycling audience through authentic engagement and real experiences." },
  { icon: Globe, title: "Market Expansion", description: "High-frequency brand exposure across 150+ track days with estimated thousands of on-ground impressions annually." },
  { icon: Award, title: "Premium Brand Positioning", description: "Premium brand positioning within motorsports with consistent digital impressions via content ecosystem." },
];

const galleryPreviewImages = [
  { src: courseGallery1, caption: "Partnership activation event" },
  { src: courseGallery2, caption: "Co-branded track session" },
  { src: courseGallery3, caption: "Partner gear on riders" },
  { src: courseGallery4, caption: "Sponsored paddock area" },
  { src: courseGallery5, caption: "Brand visibility at events" },
  { src: courseGallery6, caption: "Partnership celebration" },
];

const partnerTestimonials = [
  { quote: "Partnering with Mad Rabbit Racing gave us direct access to a highly engaged motorsport community. The brand visibility at track events has been exceptional.", name: "Racing Gear Co.", role: "Gear Partner" },
  { quote: "Our association with Mad Rabbit has strengthened our positioning in the Indian motorsport market. The team is professional and the riders are passionate — a perfect fit.", name: "Circuit India", role: "Track Partner" },
  { quote: "The co-branded events we've run with Mad Rabbit have delivered outstanding ROI. Their community engagement is unmatched.", name: "SpeedTech Helmets", role: "Technology Partner" },
];

const partnerFAQs = [
  {
    title: "Partnership Basics",
    icon: "🤝",
    items: [
      { question: "What types of partnerships does Mad Rabbit Racing offer?", answer: "We offer Brand Sponsorship, Track Partnership, Equipment & Gear Partnership, Media Partnership, and Corporate Sponsorship opportunities. Each is tailored to maximize mutual value." },
      { question: "Who can become a partner?", answer: "Any brand, organization, or individual aligned with motorsport, rider safety, performance, or lifestyle can explore partnership with us." },
    ],
  },
  {
    title: "Benefits",
    icon: "🏆",
    items: [
      { question: "What visibility will my brand get?", answer: "Partners receive logo placement at all events, digital presence across our social channels, website branding, on-site banners, branded gear on riders, and co-branded content across campaigns." },
      { question: "Are there event-specific partnership opportunities?", answer: "Yes! We offer event-specific sponsorships for individual track days, championship rounds, and special events." },
    ],
  },
  {
    title: "Getting Started",
    icon: "🚀",
    items: [
      { question: "How do I apply to become a partner?", answer: "Simply fill out the partnership enquiry form on this page. Our partnerships team will review your application and get back to you within 48 hours." },
      { question: "How long does the partnership approval process take?", answer: "Typically 1-2 weeks from initial enquiry to partnership confirmation." },
    ],
  },
];

const BecomePartner = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Partnership Enquiry Sent!", description: "Our team will reach out within 48 hours." });
    setForm({ fullName: "", company: "", email: "", phone: "", type: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero with Form */}
        <section className="py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left */}
              <div className="pt-4">
                <p className="text-pre-heading mb-4">PARTNERSHIP</p>
                <h1 className="text-white mb-6">
                  Partner With <span className="text-racing-gold">Mad Rabbit Racing</span>
                </h1>
                <p className="font-body text-xl text-steel-gray leading-relaxed mb-10">
                  Join India's most trusted motorcycle racing academy as a partner. Whether you're a brand, track, or organization, let's build something great together.
                </p>

                {/* Static 3x3 Logo Grid */}
                <div>
                  <p className="text-xs uppercase tracking-widest text-medium-gray font-medium mb-4 text-center">
                    10+ Leading Brands Trust Us
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {partnerLogos.slice(0, 9).map((logo) => (
                      <div
                        key={logo.name}
                        className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex items-center justify-center h-24"
                      >
                        <img
                          src={logo.logo}
                          alt={logo.name}
                          className={logo.className || "h-14 w-auto max-w-[130px] object-contain"}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right - Form Card */}
              <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08] shadow-xl">
                <h3 className="font-heading font-bold text-white text-xl mb-6">Let's Ride Together</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" required placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="premium-input" />
                  <input type="text" required placeholder="Company / Brand Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="premium-input" />
                  <input type="email" required placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="premium-input" />
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-medium-gray text-sm">+91 IN</span>
                    <input type="tel" required placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="premium-input pl-20" />
                  </div>
                  <select required value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="premium-input appearance-none">
                    <option value="" disabled>Partnership Type</option>
                    {partnershipTypes.map((t) => (
                      <option key={t} value={t} className="bg-dark-gray text-white">{t}</option>
                    ))}
                  </select>
                  <textarea required placeholder="Message / Proposal" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="premium-input resize-none" />
                  <button type="submit" className="btn-primary w-full">
                    Submit Partnership Enquiry
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <DynamicSubNav />

        {/* Why Partner With Us */}
        <section id="key-benefits" data-submenu-label="Key Benefits" className="py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-pre-heading mb-3">WHY PARTNER WITH US</p>
              <h2 className="text-white">Key <span className="text-racing-gold">Benefits</span></h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((b) => (
                <div key={b.title} className="racing-card text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-racing-gold/10 flex items-center justify-center">
                    <b.icon className="w-7 h-7 text-racing-gold" />
                  </div>
                  <h4 className="font-heading font-bold text-xl text-white mb-2">{b.title}</h4>
                  <p className="font-body text-steel-gray text-sm">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Powerful Business Opportunities */}
        <div id="business-opportunities" data-submenu-label="Opportunities">
          <PartnershipOpportunities />
        </div>

        {/* Partnership Types */}
        <div id="partnership-types" data-submenu-label="Partnership Types">
          <PartnershipTiers />
        </div>

        {/* Content & Media */}
        <div id="partner-media" data-submenu-label="Content & Media">
          <PartnerMediaShowcase />
        </div>

        {/* Gallery */}
        <div id="partner-gallery" data-submenu-label="Gallery">
          <ProgramGalleryPreview images={galleryPreviewImages} />
        </div>

        {/* Blogs */}
        <div id="partner-blogs" data-submenu-label="Blogs & Articles"><ProgramBlogPreview /></div>

        {/* Testimonials */}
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
                    <div>
                      <h4 className="font-heading font-semibold text-white text-sm">{t.name}</h4>
                      <p className="text-xs text-racing-gold">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* FAQs */}
        <div id="partner-faqs" data-submenu-label="FAQs">
          <ProgramFAQSection faqData={partnerFAQs} programName="partnerships" />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BecomePartner;
