import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, Users, Check, Trophy, Target, Eye, Settings, Zap, Shield, Gauge } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";
import courseGallery6 from "@/assets/course-gallery-6.jpg";
import programPersonal from "@/assets/program-personal-new.jpg";

const curriculum = [
  { icon: Target, title: "PRE-SESSION GOAL SETTING", description: "Define clear objectives before hitting the track — tailored entirely to your current level and ambitions." },
  { icon: Eye, title: "SHADOW LAPS BY COACH", description: "Your coach rides with you, observing your technique up close on every lap for real-time assessment." },
  { icon: Gauge, title: "VIDEO DEBRIEF", description: "After every session, review your rides with your coach — pinpointing exactly what to improve." },
  { icon: Settings, title: "CUSTOMIZED DRILLS", description: "Drills designed specifically to target your weak points and accelerate improvement." },
  { icon: Zap, title: "REAL-TIME ADJUSTMENTS", description: "Mid-session corrections and coaching to immediately refine your technique on track." },
  { icon: Shield, title: "WRITTEN IMPROVEMENT PLAN", description: "Take home a detailed post-day plan outlining your progress and next steps." },
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];

const stats = [
  { icon: Clock, value: "Half to Multi-Day", label: "DURATION" },
  { icon: Users, value: "1:1 Ratio", label: "COACH-TO-RIDER" },
  { icon: Shield, value: "All Levels", label: "SKILL LEVEL" },
  { icon: Trophy, value: "Custom Plan", label: "OUTCOME" },
];

const packages = [
  {
    name: "Starter",
    price: "₹12,000",
    duration: "Half-Day",
    features: ["1 coach : 1 rider", "Goal setting session", "2 track sessions", "Post-session debrief"],
    recommended: false,
  },
  {
    name: "Advanced",
    price: "₹22,000",
    duration: "Full Day",
    features: ["1 coach : 1 rider", "4 track sessions", "Video analysis", "Written improvement plan", "Data logging review"],
    recommended: true,
  },
  {
    name: "Continuous Training",
    price: "₹55,000",
    duration: "Multi-Day / Monthly",
    features: ["Ongoing personal coaching", "Circuit progression tracking", "Race preparation", "Priority scheduling", "Monthly performance reports"],
    recommended: false,
  },
];

const features = [
  { icon: Users, label: "Dedicated personal coach" },
  { icon: Target, label: "1:1 rider-to-coach ratio" },
  { icon: Zap, label: "Real-time track feedback" },
  { icon: Eye, label: "Video analysis" },
  { icon: Settings, label: "Customised training plan" },
  { icon: Gauge, label: "Circuit-specific coaching" },
];

const OneOnOneCoaching = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img src={programPersonal} alt="One on One Coaching" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-racing-black/70 via-racing-black/50 to-racing-black/90" />
          </div>
          <div className="racing-container relative z-10 text-center py-32">
            <div className="inline-block bg-electric-cyan text-racing-black font-heading font-bold text-xs uppercase tracking-widest px-5 py-1.5 rounded-full mb-6">
              EXCLUSIVE
            </div>
            <h1 className="text-foreground font-heading font-bold uppercase tracking-tight mb-4">
              One on One <span className="text-racing-gold">Coaching</span>
            </h1>
            <p className="text-foreground/80 text-xl max-w-2xl mx-auto">
              Your learning curve, accelerated.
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
            <p className="text-muted-foreground text-base leading-relaxed mb-4">
              Your learning curve takes off here. With limited entries and multiple coaches, we work intensively over two to three days at technical circuits — riding closely with you, offering constant feedback. Through rigorous technical drills, we help you develop strong muscle memory for the right techniques, accelerating your progression toward expert-level riding. Expect video reviews, real-time adjustments, and rapid improvement. Whether you aim to be a better road rider or pursue racing, we offer packages for continuous training, pushing you to achieve your goals with speed and precision.
            </p>
            <p className="text-electric-cyan text-sm font-medium italic">
              For any skill level — from beginners seeking a safe, structured start to experienced racers chasing faster lap times.
            </p>
          </div>
        </section>

        {/* Curriculum */}
        <section className="section-light">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-racing-gold font-heading font-bold uppercase mb-3">What's Included</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">Every session is built around your goals</p>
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
              <p className="text-muted-foreground text-sm">Flexible options for every commitment level</p>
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
              <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-2">Training in Action</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-[1200px] mx-auto">
              {galleryImages.map((img, i) => (
                <div key={i} className="aspect-[4/3] rounded-lg overflow-hidden border border-border hover:border-racing-gold/60 hover:scale-[1.02] transition-all duration-200">
                  <img src={img} alt={`Coaching session ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-accent">
          <div className="racing-container text-center">
            <h2 className="text-foreground mb-4">
              Ready to <span className="text-racing-gold">Accelerate</span> Your Riding?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Get personalized coaching from India's finest instructors — built entirely around your goals.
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

export default OneOnOneCoaching;
