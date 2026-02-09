import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealOnScroll, MagneticButton, AnimatedCounter, SpeedLines } from "./animations";
import CountdownTimer from "./CountdownTimer";

const UpcomingSessionSection = () => {
  // Set target date to 15 days from now
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 15);

  const partners = ["FMSCI", "MMRT", "TVS Racing", "Race Dynamics", "Motul"];

  return (
    <section className="py-28 bg-racing-black relative overflow-hidden">
      {/* Speed Lines Background */}
      <SpeedLines color="gold" opacity={0.08} />
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-electric-cyan/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-racing-gold/10 rounded-full blur-3xl" />
      
      {/* Borders */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-electric-cyan via-racing-gold to-electric-cyan" />

      <div className="racing-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <RevealOnScroll direction="left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-electric-cyan/10 backdrop-blur-sm border border-electric-cyan/20 text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-8">
                <Sparkles className="w-4 h-4" />
                Next Session
              </div>
              
              <h2 className="text-white mb-8">
                LEVEL 1 & 2 <span className="text-gradient-gold">TRACK SCHOOL</span>
              </h2>

              <div className="space-y-4 mb-8">
                {/* Date Card */}
                <motion.div 
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-electric-cyan/30 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-electric-cyan to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Calendar className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-white text-xl">
                      March 15-16, 2025
                    </div>
                    <div className="font-body text-steel-gray/80">
                      2 Days • 8:00 AM - 5:00 PM
                    </div>
                  </div>
                </motion.div>

                {/* Location Card */}
                <motion.div 
                  className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-electric-cyan/30 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-electric-cyan to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-white text-xl">
                      Madras Motor Race Track
                    </div>
                    <div className="font-body text-steel-gray/80">
                      Irungattukottai, Chennai
                    </div>
                  </div>
                </motion.div>

                {/* Spots Left Card */}
                <motion.div 
                  className="flex items-center gap-4 p-5 rounded-2xl bg-racing-gold/10 backdrop-blur-sm border border-racing-gold/30"
                  animate={{ 
                    boxShadow: ["0 0 0 0 rgba(234, 179, 8, 0)", "0 0 30px 10px rgba(234, 179, 8, 0.1)", "0 0 0 0 rgba(234, 179, 8, 0)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-racing-gold to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-racing-gold text-xl">
                      Only 5 Spots Left!
                    </div>
                    <div className="font-body text-steel-gray/80">
                      7 of 12 spots booked
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Pricing */}
              <motion.div 
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 mb-8"
                whileHover={{ borderColor: "rgba(0, 178, 218, 0.3)" }}
              >
                <div className="flex items-end gap-4 mb-3">
                  <div>
                    <span className="font-body text-sm text-steel-gray/60 line-through">
                      ₹18,000
                    </span>
                    <div className="font-stat text-5xl text-gradient-gold">₹16,000</div>
                  </div>
                  <motion.span 
                    className="bg-gradient-to-r from-success to-emerald-500 text-white font-heading font-bold text-sm uppercase px-4 py-2 rounded-full mb-2 shadow-lg"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    SAVE ₹2,000
                  </motion.span>
                </div>
                <p className="font-body text-sm text-steel-gray/70">
                  Early bird pricing ends in 5 days. Includes bike rental, F&B, and certification.
                </p>
              </motion.div>

              <MagneticButton strength={0.3}>
                <Link 
                  to="/contact" 
                  className="group inline-flex items-center gap-3 bg-gradient-to-r from-racing-gold to-orange-500 text-racing-black font-heading font-bold text-lg uppercase tracking-wide px-10 py-5 rounded-xl shadow-[0_8px_32px_rgba(234,179,8,0.4)] hover:shadow-[0_12px_40px_rgba(234,179,8,0.5)] transition-all duration-300"
                >
                  Reserve Your Spot Now
                  <motion.span
                    animate={{ x: [0, 6, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-6 h-6" />
                  </motion.span>
                </Link>
              </MagneticButton>
            </motion.div>
          </RevealOnScroll>

          {/* Right - Countdown */}
          <RevealOnScroll direction="right">
            <CountdownTimer targetDate={targetDate} />
          </RevealOnScroll>
        </div>

        {/* Partner Logos */}
        <RevealOnScroll className="mt-20 pt-12 border-t border-white/10" delay={0.3}>
          <p className="font-body text-sm uppercase tracking-widest text-steel-gray/50 mb-8 text-center">
            Trusted Partners
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {partners.map((partner, index) => (
              <motion.div
                key={partner}
                className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-heading font-bold text-lg text-white/60 hover:text-electric-cyan hover:border-electric-cyan/30 transition-all duration-300 cursor-pointer"
                whileHover={{ scale: 1.05, y: -2 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
      
      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-racing-gold via-electric-cyan to-racing-gold" />
    </section>
  );
};

export default UpcomingSessionSection;
