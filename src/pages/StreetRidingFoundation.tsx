import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Users, Check, Trophy, Settings, Eye, Target, Gauge, Bike, Shield, CornerDownRight, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import courseGallery1 from "@/assets/course-gallery-1.jpg";
import courseGallery2 from "@/assets/course-gallery-2.jpg";
import courseGallery3 from "@/assets/course-gallery-3.jpg";
import courseGallery4 from "@/assets/course-gallery-4.jpg";
import courseGallery5 from "@/assets/course-gallery-5.jpg";
import courseGallery6 from "@/assets/course-gallery-6.jpg";

const modules = [
  { icon: Settings, title: "TRACK WALK", description: "A guided walk to help riders familiarize themselves with key sections of the track and understand basic track components." },
  { icon: Bike, title: "BASIC MOTORCYCLE GEOMETRY", description: "Exploring how the bike's design affects handling and performance." },
  { icon: Gauge, title: "CONTROLS & SEQUENCE", description: "Learning the functions of each control and how to use them in a coordinated sequence." },
  { icon: Gauge, title: "THROTTLE MANAGEMENT", description: "Developing smoother acceleration and balance by improving throttle control." },
  { icon: Target, title: "BODY POSITIONING", description: "Techniques for correct upper and lower body posture to enhance control." },
  { icon: Eye, title: "VISION MANAGEMENT", description: "Training riders to use their eyes effectively to plan and maintain smooth riding lines." },
  { icon: CornerDownRight, title: "CORNERING TECHNIQUE", description: "Learning how to approach and take corners safely and efficiently." },
  { icon: Shield, title: "BRAKING TECHNIQUE", description: "Understanding braking points and techniques for maximum control." },
  { icon: Settings, title: "COUNTERSTEERING", description: "Practicing countersteering to initiate turns with precision, especially at higher speeds." },
];

const galleryImages = [courseGallery1, courseGallery2, courseGallery3, courseGallery4, courseGallery5, courseGallery6];

const stats = [
  { icon: Clock, value: "4 Days", label: "DURATION" },
  { icon: Users, value: "8-10 Riders", label: "GROUP SIZE" },
  { icon: Check, value: "Bike Included", label: "EQUIPMENT" },
  { icon: Trophy, value: "FMSCI Certified", label: "CERTIFICATION" },
];

const StreetRidingFoundation = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-[1200px] mx-auto">
        {/* SECTION 1 — HEADER */}
        <section className="pt-28 pb-16 px-6 text-center">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-racing-gold text-sm mb-10 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Courses
          </button>

          <div className="inline-block bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-widest px-5 py-1.5 rounded-full mb-6">
            FOUNDATION
          </div>

          <h1 className="text-foreground font-heading font-bold text-4xl md:text-5xl uppercase tracking-tight mb-2">
            Street Riding Training
          </h1>
          <p className="text-foreground text-lg uppercase tracking-wide mb-6">(Level 1 & Level 2)</p>

          {/* Red divider */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-10 h-1 rounded-full" style={{ backgroundColor: "#8B0000" }} />
            <div className="w-10 h-1 rounded-full" style={{ backgroundColor: "#8B0000" }} />
          </div>

          <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
            The two-day Street Riding Training session will cover fundamental skills focused on building confidence and safety for road riding
          </p>
        </section>

        {/* SECTION 2 — STATS BAR */}
        <section className="mx-6 mb-16">
          <div className="bg-card rounded-2xl border border-border p-6">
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

        {/* SECTION 3 — CURRICULUM HEADING */}
        <section className="text-center mb-10 px-6">
          <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-3">
            What You Will Learn
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            9 modules covering everything from basics to advanced riding techniques
          </p>
        </section>

        {/* SECTION 4 — 9 MODULE GRID */}
        <section className="mx-6 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
            {modules.map((mod, i) => (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="bg-card border border-border p-10 text-center hover:border-racing-gold/60 transition-colors duration-200"
              >
                <div className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center" style={{ backgroundColor: "#8B0000" }}>
                  <mod.icon className="w-6 h-6 text-racing-gold" />
                </div>
                <h4 className="text-foreground font-heading font-bold text-sm uppercase tracking-wider mb-3">
                  {mod.title}
                </h4>
                <p className="text-muted-foreground text-[13px] leading-relaxed">
                  {mod.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 5 — IMAGE GALLERY */}
        <section className="px-6 mb-20">
          <div className="text-center mb-8">
            <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-2">
              On The Track
            </h2>
            <p className="text-muted-foreground text-sm italic">
              Real riders. Real training. Real results.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-lg overflow-hidden border border-border hover:border-racing-gold/60 hover:scale-[1.02] transition-all duration-200"
              >
                <img src={img} alt={`Training photo ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6 — PRICING & CTA */}
        <section className="px-6 mb-16">
          <div className="max-w-md mx-auto bg-card border border-racing-gold/30 rounded-xl p-10 text-center">
            <span className="text-racing-gold text-[11px] uppercase font-bold tracking-widest">Investment</span>

            <div className="mt-3 mb-1">
              <span className="text-muted-foreground text-lg line-through">₹15,000</span>
            </div>
            <div className="text-racing-gold font-stat text-5xl font-bold mb-3">₹12,000</div>

            <span className="inline-block bg-green-500/20 text-green-400 text-xs font-bold px-3 py-1 rounded-full mb-6">
              You save ₹3,000
            </span>

            <div className="h-px bg-racing-gold/30 mb-6" />

            <div className="text-left space-y-2.5 mb-8">
              {["Bike included", "Safety gear provided", "FMSCI Level 1 & 2 certification", "Expert coaching", "Track access all 4 days"].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-foreground text-sm">
                  <Check className="w-4 h-4 text-racing-gold flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link
              to="/events#upcoming"
              className="block w-full bg-racing-gold text-racing-black font-heading font-bold text-base uppercase py-4 rounded-lg hover:brightness-110 transition-all"
            >
              Book Now <ArrowRight className="inline w-4 h-4 ml-1" />
            </Link>

            <p className="text-muted-foreground text-xs italic mt-4">Limited to 8-10 riders per batch</p>
          </div>
        </section>

        {/* SECTION 7 — BOTTOM BACK LINK */}
        <div className="text-center pb-20">
          <Link to="/programs" className="inline-flex items-center gap-1.5 text-racing-gold text-sm hover:underline">
            <ArrowLeft className="w-4 h-4" /> View All Courses
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StreetRidingFoundation;
