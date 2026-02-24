import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Settings, Target, Gauge, Eye, Shield, Flag, Users, Timer, CornerDownRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import trackHero from "@/assets/track-hero.jpg";
import trackMidbreak from "@/assets/track-midbreak.jpg";
import { useEffect } from "react";

const modules = [
  { icon: Settings, title: "TRACK RIDING RULES", description: "Understanding and following the unique rules of track riding, distinct from public road regulations, with a focus on safety and racecraft." },
  { icon: CornerDownRight, title: "RACING LINES", description: "Learning to identify and follow racing lines to optimize speed and efficiency through each corner." },
  { icon: Gauge, title: "ACCELERATION & BRAKING POINTS", description: "Developing precise timing and techniques for accelerating and braking within track limits." },
  { icon: Target, title: "CORNERING AT SPEED", description: "Techniques for safe, controlled cornering at higher speeds, improving track control and performance." },
  { icon: Users, title: "PASSING RULES & ETIQUETTE", description: "Understanding safe passing strategies and track etiquette to enhance rider safety and respect for fellow riders." },
  { icon: Eye, title: "UNDERSTANDING YOUR TIRES", description: "Analyzing tire wear patterns and understanding the limits of tire life, helping riders identify when to adjust their riding style or replace tires for optimum safety and performance." },
  { icon: Flag, title: "FLAGS & VISUAL COMMUNICATION", description: "Learning the meanings of various race flags and how they're used for communication during track sessions." },
  { icon: Timer, title: "RACE START PROCEDURE", description: "Covering the standard procedures for starting a race, including grid positions, signaling, and timing." },
  { icon: Shield, title: "RACE OFFICIALS & ROLES", description: "An introduction to the roles of race officials, including marshals, race directors, and technical inspectors, to understand the organizational structure and ensure a safe racing environment." },
];

const TrackRidingTraining = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Track Riding Training | Level 3 & 4";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* HERO SECTION */}
        <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
          <img
            src={trackHero}
            alt="Track riding training"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

          {/* Speed lines */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-px bg-racing-gold/20"
                style={{ top: `${15 + i * 14}%`, left: "-10%", width: "120%" }}
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "linear", delay: i * 0.4 }}
              />
            ))}
          </div>

          <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 text-racing-gold text-sm mb-8 hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Courses
            </button>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-block bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-widest px-5 py-1.5 rounded-full mb-6">
                ADVANCED
              </div>

              <h1 className="text-racing-gold font-heading font-bold text-4xl md:text-6xl uppercase tracking-tight mb-3">
                Track Riding Training
              </h1>
              <p className="text-foreground text-lg uppercase tracking-wide mb-4">(Level 3 & 4)</p>

              {/* Red divider */}
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="w-10 h-1 rounded-full bg-destructive" />
                <div className="w-10 h-1 rounded-full bg-destructive" />
              </div>

              <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
                The final day focuses on Track Riding Techniques. Here, participants will apply skills learned in the previous sessions while adapting to the specific requirements of track riding. This session emphasizes techniques essential for motorcycle racing as a recreational or professional pursuit.
              </p>
            </motion.div>
          </div>
        </section>

        {/* MID-PAGE VISUAL BREAK */}
        <section className="relative h-64 overflow-hidden">
          <img src={trackMidbreak} alt="Track action" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </section>

        {/* SKILLS GRID SECTION */}
        <section className="max-w-[1200px] mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <h2 className="text-foreground font-heading font-bold text-2xl md:text-3xl uppercase mb-3">
              What You Will Learn
            </h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              9 modules covering advanced track riding and racing techniques
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
            {modules.map((mod, i) => (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="bg-card border border-border p-10 text-center hover:border-racing-gold/60 hover:scale-[1.02] transition-all duration-200 group"
              >
                <div className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center bg-racing-gold group-hover:shadow-[0_0_16px_hsl(var(--racing-gold)/0.4)] transition-shadow duration-200">
                  <mod.icon className="w-6 h-6 text-white" />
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

        {/* CTA SECTION */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-[1200px] mx-auto px-6 text-center">
            <h2 className="text-racing-gold font-heading font-bold text-2xl md:text-3xl uppercase mb-6">
              Ready to Hit the Track?
            </h2>
            <p className="text-muted-foreground text-base max-w-lg mx-auto mb-8">
              Take your riding to the next level with our FMSCI-certified Level 3 track training program.
            </p>
            <Link
              to="/events#upcoming"
              className="inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-bold text-base uppercase px-8 py-4 rounded-lg hover:bg-transparent hover:text-racing-gold border-2 border-racing-gold transition-all duration-200"
            >
              Book Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* BOTTOM BACK LINK */}
        <div className="text-center py-12">
          <Link to="/programs" className="inline-flex items-center gap-1.5 text-racing-gold text-sm hover:underline">
            <ArrowLeft className="w-4 h-4" /> View All Courses
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TrackRidingTraining;
