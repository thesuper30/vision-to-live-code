import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, Eye, Users, Globe, Megaphone, Award, Handshake, ExternalLink, Quote } from "lucide-react";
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

const benefits = [
  { icon: Eye, title: "Brand Visibility", description: "Logo placement at events, on-site banners, and digital presence across all channels." },
  { icon: Users, title: "Engaged Audience", description: "Access to 7,000+ passionate motorsport enthusiasts and growing community." },
  { icon: Globe, title: "Online Exposure", description: "Featured on website, social media mentions, and email campaigns." },
  { icon: Megaphone, title: "Event Presence", description: "Booth space, product showcases, and brand activations at racing events." },
  { icon: Award, title: "FMSCI Credibility", description: "Association with India's premier FMSCI-certified racing academy." },
  { icon: Handshake, title: "Networking", description: "Connect with industry leaders, riders, and motorsport professionals." },
];

const partners = [
  { name: "TVS Racing", logo: tvsRacingLogo, type: "Title Sponsor", description: "India's leading racing motorcycle manufacturer", event: "All Programs", active: true },
  { name: "MRF Tyres", logo: mrfTyresLogo, type: "Technical Partner", description: "Premium tyre solutions for racing", event: "Track Programs", active: true },
  { name: "Motul", logo: motulLogo, type: "Technical Partner", description: "High-performance lubricants", event: "All Events", active: true },
  { name: "Alpinestars", logo: alpinestarsLogo, type: "Gear & Equipment Partner", description: "World-class racing gear & protection", event: "Safety Programs", active: true },
  { name: "Pirelli", logo: pirelliLogo, type: "Technical Partner", description: "Performance tyre technology", event: "Advanced Programs", active: true },
  { name: "Akrapovic", logo: akrapovicLogo, type: "Technical Partner", description: "Premium exhaust systems", event: "Superbike Events", active: true },
  { name: "Dainese", logo: daineseLogo, type: "Gear & Equipment Partner", description: "Safety innovation leader", event: "All Programs", active: true },
  { name: "GoPro", logo: goproLogo, type: "Media Partner", description: "Action cameras & content creation", event: "Media Coverage", active: true },
  { name: "Race Dynamics", logo: raceDynamicsLogo, type: "Technical Partner", description: "Racing technology & telemetry", event: "Data Analysis", active: true },
  { name: "Kari Speedway", logo: kariSpeedwayLogo, type: "Event Partner", description: "Premier racing circuit in South India", event: "Track Events 2023", active: false },
];

const partnershipTypes = [
  "Title Sponsor",
  "Event Partner",
  "Gear & Equipment Partner",
  "Media Partner",
  "Technical Partner",
];

const Partnership = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    company: "",
    contact: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Partnership Inquiry Sent!", description: "Our team will reach out within 48 hours." });
    setForm({ company: "", contact: "", email: "", phone: "", type: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-20 lg:py-28 bg-racing-black relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 40px, hsl(42 98% 55%) 40px, hsl(42 98% 55%) 41px)" }} />
          <div className="racing-container relative z-10 text-center">
            <p className="text-pre-heading mb-4">PARTNERSHIP OPPORTUNITIES</p>
            <h1 className="text-white mb-6">
              Partner <span className="text-racing-gold">With Us</span>
            </h1>
            <p className="font-body text-xl text-steel-gray max-w-3xl mx-auto leading-relaxed">
              Join forces with India's premier FMSCI-certified racing academy. Reach a passionate motorsport community of 7,000+ riders through events, training programs, and digital platforms.
            </p>
          </div>
        </section>

        {/* Why Partner */}
        <section className="py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-pre-heading mb-3">WHY PARTNER WITH US</p>
              <h2 className="text-white">Key <span className="text-racing-gold">Benefits</span></h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

        {/* Partners Grid */}
        <section className="py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-14">
              <p className="text-pre-heading mb-3">OUR NETWORK</p>
              <h2 className="text-white">Current & Past <span className="text-racing-gold">Partners</span></h2>
            </div>

            {/* Flat 3×4 grid of all partners */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...partners, ...Array(Math.max(0, 12 - partners.length)).fill(null)].slice(0, 12).map((p, i) => (
                p ? (
                  <div key={p.name} className="bg-light-gray rounded-xl border border-white/[0.08] p-5 flex flex-col">
                    <div className="flex items-center gap-4 mb-3">
                      <img src={p.logo} alt={p.name} className="h-12 w-auto max-w-[100px] object-contain rounded" />
                      <div>
                        <h6 className="font-heading font-bold text-white text-lg">{p.name}</h6>
                        <span className="text-xs font-medium text-racing-gold">{p.type}</span>
                      </div>
                    </div>
                    <p className="text-sm text-steel-gray mb-1">{p.description}</p>
                    <p className="text-xs text-medium-gray mb-4">{p.event}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <span className={`text-xs font-medium ${p.active ? "text-racing-gold" : "text-medium-gray"}`}>
                        {p.active ? "Active Partner" : "Past Partner"}
                      </span>
                      <button className="inline-flex items-center gap-1.5 text-xs text-electric-cyan font-medium hover:underline">
                        Visit Website <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div key={`placeholder-${i}`} className="bg-light-gray/50 rounded-xl border border-white/[0.05] border-dashed p-5 flex items-center justify-center min-h-[180px]">
                    <span className="text-medium-gray text-sm font-body">Partner Slot Available</span>
                  </div>
                )
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-12 bg-dark-gray">
          <div className="racing-container max-w-3xl text-center">
            <Quote className="w-10 h-10 text-racing-gold/40 mx-auto mb-4" />
            <p className="font-body text-lg text-white italic leading-relaxed mb-4">
              "Partnering with Mad Rabbit Racing has given us incredible brand visibility among India's most passionate motorsport community. The professionalism and reach of their events is unmatched."
            </p>
            <p className="font-heading font-bold text-racing-gold">— Motorsport Partner</p>
          </div>
        </section>

        {/* Partnership Inquiry Form */}
        <section className="py-16 lg:py-24 bg-racing-black">
          <div className="racing-container max-w-2xl">
            <div className="text-center mb-10">
              <p className="text-pre-heading mb-3">GET IN TOUCH</p>
              <h2 className="text-white mb-4">
                Interested in <span className="text-racing-gold">Partnering?</span>
              </h2>
              <p className="font-body text-steel-gray">Fill in your details and our partnerships team will reach out.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" required placeholder="Company Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="premium-input" />
              <input type="text" required placeholder="Contact Person Name" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} className="premium-input" />
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="email" required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="premium-input" />
                <input type="tel" required placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="premium-input" />
              </div>
              <select required value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="premium-input appearance-none">
                <option value="" disabled>Type of Partnership Interested In</option>
                {partnershipTypes.map((t) => (
                  <option key={t} value={t} className="bg-dark-gray text-white">{t}</option>
                ))}
              </select>
              <textarea required placeholder="Message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="premium-input resize-none" />
              <button type="submit" className="btn-primary w-full">
                Submit Partnership Inquiry
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Partnership;
