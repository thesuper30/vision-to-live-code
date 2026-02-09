import { forwardRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Sparkles, Phone, FileText, Calendar, MapPin, Shield, Award, Clock, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealOnScroll, MagneticButton, SpeedLines } from "./animations";

const trustBadges = [
  { icon: Shield, label: "Money-back Guarantee" },
  { icon: Award, label: "FMSCI Certified" },
  { icon: Clock, label: "Insurance Included" },
  { icon: Calendar, label: "Flexible Dates" },
];

const CTASection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section ref={ref} className="relative overflow-hidden py-28 bg-gradient-to-br from-racing-black via-dark-gray to-racing-black">
      {/* Speed Lines Background */}
      <SpeedLines color="cyan" opacity={0.1} />
      
      {/* Decorative elements */}
      <motion.div 
        className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-electric-cyan/15 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-racing-gold/15 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-electric-cyan to-transparent" />

      <div className="racing-container relative z-10 text-center">
        <RevealOnScroll>
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-electric-cyan/20 text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-8"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-4 h-4" />
            Ready to Start?
          </motion.div>
        </RevealOnScroll>
        
        <RevealOnScroll delay={0.1}>
          <h2 className="text-white mb-6 max-w-4xl mx-auto">
            READY TO START YOUR{" "}
            <span className="text-gradient-cyan">RACING JOURNEY</span>?
          </h2>
        </RevealOnScroll>
        
        <RevealOnScroll delay={0.2}>
          <p className="font-body text-xl text-steel-gray/80 max-w-2xl mx-auto mb-12 leading-relaxed">
            Join India's most successful racing academy and accelerate your motorsport career
          </p>
        </RevealOnScroll>

        {/* Main CTA */}
        <RevealOnScroll delay={0.3}>
          <MagneticButton strength={0.4}>
            <Link 
              to="/contact" 
              className="group inline-flex items-center gap-4 bg-gradient-to-r from-electric-cyan to-[hsl(195,100%,50%)] text-white font-heading font-bold text-xl uppercase tracking-wide px-12 py-6 rounded-2xl shadow-[0_8px_40px_hsl(195,100%,45%,0.5)] hover:shadow-[0_16px_60px_hsl(195,100%,45%,0.6)] transition-all duration-300"
            >
              Book Your Session Now
              <motion.span
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronRight className="w-7 h-7" />
              </motion.span>
            </Link>
          </MagneticButton>
        </RevealOnScroll>
        
        {/* Secondary CTAs */}
        <RevealOnScroll delay={0.4}>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white font-heading font-semibold text-sm uppercase hover:bg-white/10 hover:border-white/20 transition-all"
              whileHover={{ y: -2 }}
            >
              <FileText className="w-4 h-4" />
              Download Brochure
            </motion.a>
            <motion.a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white font-heading font-semibold text-sm uppercase hover:bg-white/10 hover:border-white/20 transition-all"
              whileHover={{ y: -2 }}
            >
              <Phone className="w-4 h-4" />
              Schedule Call
            </motion.a>
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white font-heading font-semibold text-sm uppercase hover:bg-white/10 hover:border-white/20 transition-all"
              whileHover={{ y: -2 }}
            >
              <MapPin className="w-4 h-4" />
              Visit Academy
            </motion.a>
          </div>
        </RevealOnScroll>

        {/* Trust Badges */}
        <RevealOnScroll delay={0.5}>
          <div className="mt-16 flex flex-wrap justify-center gap-6 md:gap-10">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={badge.label}
                className="flex items-center gap-3 text-steel-gray/70"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ color: "hsl(195 100% 45%)" }}
              >
                <badge.icon className="w-5 h-5" />
                <span className="font-body text-sm">{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Contact Info */}
        <RevealOnScroll delay={0.6}>
          <div className="mt-16 pt-12 border-t border-white/10">
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
              <a href="tel:+919876543210" className="font-body text-white hover:text-electric-cyan transition-colors">
                +91 98765 43210
              </a>
              <a href="mailto:info@madrabbitracing.com" className="font-body text-white hover:text-electric-cyan transition-colors">
                info@madrabbitracing.com
              </a>
              <span className="font-body text-steel-gray/70">
                Madras Motor Race Track, Chennai
              </span>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-racing-gold to-transparent" />
    </section>
  );
});

CTASection.displayName = "CTASection";

export default CTASection;
