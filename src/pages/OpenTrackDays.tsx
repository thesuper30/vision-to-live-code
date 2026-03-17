import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, Users, Check, Trophy, Target, Shield, Zap, Eye, Settings, Gauge, Wrench, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";
import courseGallery6 from "@/assets/course-gallery-6.jpg";
import programLevel1 from "@/assets/program-level1-new.jpg";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const expectations = [
  { icon: Users, title: "SPLIT BY EXPERIENCE", description: "Sessions split by experience level — Novice, Intermediate, and Advanced groups for optimal learning." },
  { icon: Trophy, title: "CHAMPION MENTORS", description: "National champion mentors ride with you on track and are accessible in the paddock all day." },
  { icon: Shield, title: "MARSHALS & MEDICAL", description: "On-site marshals and medical support throughout the day for complete safety." },
  { icon: Zap, title: "PADDOCK ACCESS", description: "Paddock space with power available — set up your pit area for the day." },
  { icon: Target, title: "COACHING ADD-ON", description: "Optional personal coaching add-on available for focused 1:1 improvement sessions." },
  { icon: Wrench, title: "SAFETY INSPECTION", description: "Bike and gear safety inspection before riding — ensuring every machine meets track standards." },
];

const mentors = [
  { name: "Rajiv Sethu", title: "National Superbike Champion", bio: "Multi-time national champion with over 15 years of racing experience across domestic and international circuits.", image: coach1 },
  { name: "Deepak Ravikumar", title: "National Racing Champion", bio: "Known for precision coaching and rider development — has mentored over 200 riders to their first podium.", image: coach2 },
  { name: "Anish Shetty", title: "FMSCI Certified Coach", bio: "Professional racer turned coach — specializes in helping riders break through performance plateaus.", image: coach3 },
];

const whatToBring = [
  "Your bike (must pass noise & safety checks)",
  "Full leathers, helmet, gloves, boots",
  "Valid ID",
  "Paddock essentials (toolkit, fuel, snacks)",
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];

const stats = [
  { icon: Clock, value: "Full Day", label: "DURATION" },
  { icon: Users, value: "15-20 Riders", label: "GROUP SIZE" },
  { icon: Shield, value: "All Levels", label: "EXPERIENCE" },
  { icon: Trophy, value: "Champion Mentors", label: "COACHING" },
];

const packages = [
  {
    name: "Novice Entry",
    price: "₹5,000",
    duration: "Full Day",
    features: ["Guided novice sessions", "Champion Q&A access", "Safety briefing & inspection", "Paddock space"],
    recommended: false,
  },
  {
    name: "Intermediate Entry",
    price: "₹7,000",
    duration: "Full Day",
    features: ["Open intermediate sessions", "Mentor tips on track", "Optional coaching add-on", "All novice benefits"],
    recommended: true,
  },
  {
    name: "Advanced Entry",
    price: "₹9,000",
    duration: "Full Day",
    features: ["Unrestricted sessions", "Direct champion mentorship", "Priority track time", "All intermediate benefits"],
    recommended: false,
  },
];

const coachingAddon = {
  name: "Coaching Add-On",
  price: "+₹5,000",
  description: "Personal 1:1 session with a coach during the day",
};

const features = [
  { icon: Trophy, label: "National champion mentors" },
  { icon: Users, label: "All experience levels welcome" },
  { icon: Target, label: "Split sessions by skill level" },
  { icon: Eye, label: "On-track & paddock access to mentors" },
  { icon: Shield, label: "Medical & marshal support" },
  { icon: Zap, label: "Optional coaching upgrades" },
];

const OpenTrackDays = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img src={programLevel1} alt="Open Track Day" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-racing-black/70 via-racing-black/50 to-racing-black/90" />
          </div>
          <div className="racing-container relative z-10 text-center py-32">
            <div className="inline-block bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-widest px-5 py-1.5 rounded-full mb-6">
              OPEN
            </div>
            <h1 className="text-foreground font-heading font-bold uppercase tracking-tight mb-4">
              Open Track Day <span className="text-racing-gold">Mentorship</span>
            </h1>
            <p className="text-foreground/80 text-xl max-w-2xl mx-auto">
              Open track. Champion-level support at every turn.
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
            <p className="text-muted-foreground text-base leading-relaxed">
              On these open track days, our esteemed national champions are at your service — right there with you, accessible on track and off. They provide tips, answer questions, and offer real guidance throughout the day. Whether you're a beginner looking for key insights or an advanced rider aiming to fine-tune, this is your chance to learn from the best. It's an open track, but with champion-level support at every turn.
            </p>
          </div>
        </section>

        {/* What to Expect */}
        <section className="section-light">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What to Expect</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 max-w-[1200px] mx-auto">
              {expectations.map((mod, i) => (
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

        {/* Champion Mentors */}
        <section className="section-dark">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">Champion Mentors</h2>
              <p className="text-muted-foreground text-sm">Learn from India's finest racers</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {mentors.map((mentor) => (
                <div key={mentor.name} className="bg-card rounded-2xl overflow-hidden border border-border hover:border-racing-gold/30 transition-colors">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={mentor.image} alt={mentor.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h4 className="font-heading font-bold text-foreground text-lg">{mentor.name}</h4>
                    <p className="text-racing-gold text-xs font-heading font-semibold uppercase tracking-wide mb-2">{mentor.title}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{mentor.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What to Bring */}
        <section className="section-light">
          <div className="racing-container max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What to Bring</h2>
            </div>
            <div className="bg-card rounded-2xl p-8 border border-border">
              <div className="space-y-4">
                {whatToBring.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-foreground">
                    <CheckCircle className="w-5 h-5 text-racing-gold flex-shrink-0" />
                    <span className="text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="section-dark">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">Pricing & Packages</h2>
              <p className="text-muted-foreground text-sm">Choose your experience level</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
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
            {/* Coaching Add-on */}
            <div className="max-w-md mx-auto bg-card rounded-xl p-6 border border-electric-cyan/30 text-center">
              <h5 className="font-heading font-bold text-foreground text-lg mb-1">{coachingAddon.name}</h5>
              <div className="font-stat text-2xl text-electric-cyan mb-2">{coachingAddon.price}</div>
              <p className="text-muted-foreground text-sm">{coachingAddon.description}</p>
            </div>
          </div>
        </section>

        {/* Features */}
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
              <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-2">Track Day Moments</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-[1200px] mx-auto">
              {galleryImages.map((img, i) => (
                <div key={i} className="aspect-[4/3] rounded-lg overflow-hidden border border-border hover:border-racing-gold/60 hover:scale-[1.02] transition-all duration-200">
                  <img src={img} alt={`Track day ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-accent">
          <div className="racing-container text-center">
            <h2 className="text-foreground mb-4">
              Ready for a <span className="text-racing-gold">Champion-Level</span> Track Day?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Ride alongside India's national champions. Open track, elite mentorship.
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

export default OpenTrackDays;
