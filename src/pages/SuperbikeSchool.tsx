import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, Users, Check, Trophy, Gauge, Target, Shield, Zap, Eye, Settings } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";
import courseGallery6 from "@/assets/course-gallery-6.jpg";
import programSuperbike from "@/assets/program-superbike-new.jpg";

const curriculum = [
  { icon: Gauge, title: "PRECISION THROTTLE CONTROL", description: "Master throttle control at high RPM for seamless power delivery through corners and straights." },
  { icon: Shield, title: "ADVANCED BRAKING STABILITY", description: "Develop braking techniques that maintain stability at extreme speeds and heavy deceleration zones." },
  { icon: Target, title: "HIGH-SPEED LINE SELECTION", description: "Learn optimal line selection and corner exits that maximize speed while maintaining full control." },
  { icon: Zap, title: "SUPERBIKE BODY POSITIONING", description: "Body positioning tailored for superbike aerodynamics — reducing drag and improving cornering grip." },
  { icon: Eye, title: "EXTREME LEAN ANGLE MANAGEMENT", description: "Managing bike stability at extreme lean angles unique to high-performance superbikes." },
  { icon: Settings, title: "POWER-TO-WEIGHT DYNAMICS", description: "Understanding how superbike power-to-weight ratios affect acceleration, braking, and cornering." },
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];

const stats = [
  { icon: Clock, value: "1-3 Days", label: "DURATION" },
  { icon: Users, value: "4-6 Riders", label: "BATCH SIZE" },
  { icon: Shield, value: "BYO Superbike", label: "EQUIPMENT" },
  { icon: Trophy, value: "FMSCI Certified", label: "CERTIFICATION" },
];

const packages = [
  {
    name: "Essential",
    price: "₹15,000",
    duration: "1-Day Program",
    features: ["Track sessions + classroom theory", "Safety briefing & gear check", "On-track coaching", "Certificate of completion"],
    recommended: false,
  },
  {
    name: "Pro",
    price: "₹28,000",
    duration: "2-Day Program",
    features: ["Everything in Essential", "Video analysis & review", "Instructor ride-along feedback", "Detailed performance report"],
    recommended: true,
  },
  {
    name: "Elite",
    price: "₹42,000",
    duration: "3-Day Program",
    features: ["Everything in Pro", "Full telemetry data analysis", "Personal coaching sessions", "Written improvement plan", "Priority future booking"],
    recommended: false,
  },
];

const features = [
  { icon: Target, label: "On-track coaching" },
  { icon: Eye, label: "Video review & debrief" },
  { icon: Gauge, label: "Telemetry data analysis" },
  { icon: Zap, label: "Specialized superbike drills" },
  { icon: Users, label: "Small batch — limited entries" },
  { icon: Shield, label: "Safety briefing & gear check" },
];

const SuperbikeSchool = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img src={programSuperbike} alt="Superbike School" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-racing-black/70 via-racing-black/50 to-racing-black/90" />
          </div>
          <div className="racing-container relative z-10 text-center py-32">
            <div className="inline-block bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-widest px-5 py-1.5 rounded-full mb-6">
              PREMIUM
            </div>
            <h1 className="text-foreground font-heading font-bold uppercase tracking-tight mb-4">
              Superbike <span className="text-racing-gold">School</span>
            </h1>
            <p className="text-foreground/80 text-xl max-w-2xl mx-auto">
              Where raw speed meets elite control.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 bg-card">
          <div className="racing-container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-border">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center text-center px-4">
                  <stat.icon className="w-5 h-5 text-racing-gold mb-2" />
                  <span className="text-foreground font-bold text-lg">{stat.value}</span>
                  <span className="text-muted-foreground text-[11px] uppercase tracking-widest mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="section-dark">
          <div className="racing-container max-w-3xl mx-auto text-center">
            <h2 className="text-racing-gold font-heading font-bold uppercase mb-6">
              Program Overview
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-4">
              Our superbike training program is built exclusively for high-performance machine riders. We dive deep into the unique demands of superbike handling — from harnessing immense power to mastering stability at extreme speeds. Every drill is tailored to the precision and control these machines require. This is where superbike riders transform raw speed into elite control.
            </p>
            <p className="text-electric-cyan text-sm font-medium italic">
              For intermediate to advanced riders on 600cc–1000cc superbikes with prior track experience.
            </p>
          </div>
        </section>

        {/* Curriculum */}
        <section className="section-light">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What We Cover</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">Specialized drills designed for superbike performance</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 max-w-[1200px] mx-auto">
              {curriculum.map((mod, i) => (
                <motion.div
                  key={mod.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="bg-card border border-border p-10 text-center hover:border-racing-gold/60 transition-colors duration-200"
                >
                  <div className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center bg-racing-gold">
                    <mod.icon className="w-6 h-6 text-foreground" />
                  </div>
                  <h4 className="text-foreground font-heading font-bold text-sm uppercase tracking-wider mb-3">{mod.title}</h4>
                  <p className="text-muted-foreground text-[13px] leading-relaxed">{mod.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="section-dark">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">Pricing & Packages</h2>
              <p className="text-muted-foreground text-sm">Choose the intensity that matches your ambition</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`bg-card rounded-2xl p-8 border transition-all hover:-translate-y-1 relative ${
                    pkg.recommended
                      ? "border-racing-gold/30 ring-1 ring-racing-gold/20"
                      : "border-border hover:border-racing-gold/30"
                  }`}
                >
                  {pkg.recommended && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase">
                      Recommended
                    </span>
                  )}
                  <h4 className="font-heading font-bold text-foreground text-xl mb-1">{pkg.name}</h4>
                  <div className="font-stat text-3xl text-racing-gold mb-1">{pkg.price}</div>
                  <p className="text-muted-foreground text-xs mb-6">{pkg.duration}</p>
                  <ul className="space-y-2.5 mb-8">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-racing-gold flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/login" className="btn-primary text-sm w-full">
                    Book Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="section-light">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">Program Features</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {features.map((f) => (
                <div key={f.label} className="flex flex-col items-center text-center p-6 bg-card rounded-xl border border-border hover:border-racing-gold/30 transition-colors">
                  <f.icon className="w-8 h-8 text-racing-gold mb-3" />
                  <span className="text-foreground font-heading font-semibold text-sm">{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16 bg-background">
          <div className="racing-container">
            <div className="text-center mb-8">
              <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-2">On The Track</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-[1200px] mx-auto">
              {galleryImages.map((img, i) => (
                <div key={i} className="aspect-[4/3] rounded-lg overflow-hidden border border-border hover:border-racing-gold/60 hover:scale-[1.02] transition-all duration-200">
                  <img src={img} alt={`Superbike training ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-accent">
          <div className="racing-container text-center">
            <h2 className="text-foreground mb-4">
              Ready to Master Your <span className="text-racing-gold">Superbike?</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Transform raw speed into elite control with India's premier superbike training program.
            </p>
            <Link to="/login" className="btn-primary">
              Book Now <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        <div className="text-center py-10">
          <Link to="/programs" className="inline-flex items-center gap-1.5 text-racing-gold text-sm hover:underline">
            <ArrowLeft className="w-4 h-4" /> View All Programs
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SuperbikeSchool;
