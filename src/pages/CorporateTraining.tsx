import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, Users, Check, Trophy, Target, Shield, Zap, Eye, Settings, Gauge, Camera, Utensils } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";
import courseGallery6 from "@/assets/course-gallery-6.jpg";
import programSuperbike from "@/assets/program-superbike-new.jpg";

const highlights = [
  { icon: Settings, title: "FULLY MANAGED EXPERIENCE", description: "End-to-end track day hosting — from logistics to hospitality, we handle every detail." },
  { icon: Users, title: "GUIDED SESSIONS FOR ALL", description: "Professionally guided sessions for all experience levels — no prior track experience needed." },
  { icon: Shield, title: "SAFETY FIRST", description: "Comprehensive safety briefings and gear checks before every session on track." },
  { icon: Trophy, title: "TEAM CHALLENGES", description: "Timed activities and team challenges that build camaraderie and friendly competition." },
  { icon: Utensils, title: "PREMIUM HOSPITALITY", description: "Catering packages available — from refreshments to full-service dining at the paddock." },
  { icon: Target, title: "FULLY CUSTOMISABLE", description: "Every detail customisable to your group size, budget, and objectives." },
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];

const stats = [
  { icon: Users, value: "10-50 Pax", label: "GROUP SIZE" },
  { icon: Clock, value: "Half to Multi-Day", label: "DURATION" },
  { icon: Shield, value: "All Levels", label: "EXPERIENCE" },
  { icon: Trophy, value: "Custom Format", label: "FLEXIBILITY" },
];

const packages = [
  {
    name: "Base Corporate",
    price: "₹5,000",
    priceNote: "per head",
    duration: "Half Day | Up to 20 riders",
    features: ["Track access + safety briefing", "Professional session marshals", "Hospitality lounge", "Certificate of participation"],
    recommended: false,
  },
  {
    name: "Premium Corporate",
    price: "₹8,500",
    priceNote: "per head",
    duration: "Full Day | Up to 35 riders",
    features: ["Everything in Base", "Full catering package", "Team challenges & timed activities", "Photo & video coverage", "Custom branding options"],
    recommended: true,
  },
  {
    name: "Elite Private",
    price: "Custom Quote",
    priceNote: "",
    duration: "Multi-Day | Up to 50 riders",
    features: ["Fully bespoke experience", "Accommodation tie-ups", "VIP paddock access", "Awards ceremony", "Full event management"],
    recommended: false,
  },
];

const features = [
  { icon: Settings, label: "End-to-end event management" },
  { icon: Shield, label: "On-site marshals & medical support" },
  { icon: Zap, label: "Paddock space with power" },
  { icon: Utensils, label: "Hospitality & catering" },
  { icon: Camera, label: "Photo & video coverage" },
  { icon: Target, label: "Customisable branding/theming" },
];

const CorporateTraining = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img src={programSuperbike} alt="Private Track Days" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-racing-black/70 via-racing-black/50 to-racing-black/90" />
          </div>
          <div className="racing-container relative z-10 text-center py-32">
            <div className="inline-block bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-widest px-5 py-1.5 rounded-full mb-6">
              PRIVATE
            </div>
            <h1 className="text-foreground font-heading font-bold uppercase tracking-tight mb-4">
              Private Track Days — <span className="text-racing-gold">MadRabbit Style</span>
            </h1>
            <p className="text-foreground/80 text-xl max-w-2xl mx-auto">
              Just arrive and ride. We handle everything.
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
            <h2 className="text-racing-gold font-heading font-bold uppercase mb-6">Program Overview</h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-6">
              This is your track day, made effortless. We host and execute your entire private track experience — MadRabbit style. From hospitality to full track setup, we ensure ultimate fun, consistency, safety, and satisfaction. You focus on your ride — we'll focus on the rest. This is track day, elevated. Perfect for corporate groups, team outings, and client entertainment.
            </p>
          </div>
        </section>

        {/* Why Choose - Side by Side */}
        <section className="section-light">
          <div className="racing-container">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
              <div>
                <h2 className="text-racing-gold font-heading font-bold uppercase mb-6">Why Choose This?</h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Build team morale, reward high performers, or host memorable client entertainment events at the racetrack — all managed end-to-end by Mad Rabbit Racing. No logistics stress. No planning headaches. Just pure adrenaline with a premium experience.
                </p>
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4 text-electric-cyan" /> Group Size: 10–50 participants
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-electric-cyan" /> Duration: Half day / Full day / Multi-day
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Settings className="w-4 h-4 text-electric-cyan" /> Fully customisable format
                  </div>
                </div>
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img src={courseGallery1} alt="Corporate track day" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="section-dark">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">Program Highlights</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 max-w-[1200px] mx-auto">
              {highlights.map((mod, i) => (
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
        <section className="section-light">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">Pricing & Packages</h2>
              <p className="text-muted-foreground text-sm">Scalable options for every team size</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`bg-card rounded-2xl p-8 border transition-all hover:-translate-y-1 relative ${
                    pkg.recommended ? "border-racing-gold/30 ring-1 ring-racing-gold/20" : "border-border hover:border-racing-gold/30"
                  }`}
                >
                  {pkg.recommended && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase">
                      Recommended
                    </span>
                  )}
                  <h4 className="font-heading font-bold text-foreground text-xl mb-1">{pkg.name}</h4>
                  <div className="font-stat text-3xl text-racing-gold mb-1">{pkg.price}</div>
                  {pkg.priceNote && <p className="text-muted-foreground text-xs mb-1">{pkg.priceNote}</p>}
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
                    {pkg.price === "Custom Quote" ? "Enquire Now" : "Enquire Now"} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section-dark">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What We Provide</h2>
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
              <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-2">Event Gallery</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-[1200px] mx-auto">
              {galleryImages.map((img, i) => (
                <div key={i} className="aspect-[4/3] rounded-lg overflow-hidden border border-border hover:border-racing-gold/60 hover:scale-[1.02] transition-all duration-200">
                  <img src={img} alt={`Corporate event ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-accent">
          <div className="racing-container text-center">
            <h2 className="text-foreground mb-4">
              Ready to Host Your <span className="text-racing-gold">Track Day?</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Let us create an unforgettable experience for your team. Fully managed, fully customisable.
            </p>
            <Link to="/login" className="btn-primary">
              Enquire Now <ArrowRight className="w-5 h-5" />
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

export default CorporateTraining;
