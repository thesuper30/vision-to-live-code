import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-racing.jpg";

const HeroSection = () => {
  const benefits = [
    "FMSCI Certified Training",
    "National Champion Coaches",
    "2,500+ Riders Trained",
  ];

  return (
    <section className="relative min-h-screen bg-white pt-24 lg:pt-0 overflow-hidden">
      {/* Subtle background pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="racing-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen py-20 lg:py-0">
          {/* Left Content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Trust Badge */}
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-gray border border-steel-gray/20 mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-racing-gold text-racing-gold" />
                ))}
              </div>
              <span className="text-sm font-medium text-racing-black">
                Rated 4.9/5 by 247 graduates
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              className="text-racing-black leading-[1.05] mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="block">Transform Your</span>
              <span className="block text-electric-cyan">Racing Skills</span>
              <span className="block">In Just 2 Days</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              className="font-body text-lg md:text-xl text-medium-gray mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              India's only FMSCI-certified track school with a 94% podium success rate. 
              Join 2,500+ riders who've accelerated their motorsport journey with us.
            </motion.p>

            {/* Benefits List */}
            <motion.div 
              className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 text-sm text-racing-black">
                  <CheckCircle2 className="w-5 h-5 text-electric-cyan" />
                  <span className="font-medium">{benefit}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-electric-cyan text-white font-heading font-bold text-base uppercase tracking-wide px-8 py-4 rounded-xl hover:bg-electric-cyan/90 transition-colors"
              >
                Book Your Session – ₹16,000
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/programs"
                className="inline-flex items-center justify-center gap-2 bg-white text-racing-black font-heading font-bold text-base uppercase tracking-wide px-8 py-4 rounded-xl border-2 border-racing-black/10 hover:border-racing-black/30 transition-colors"
              >
                View All Programs
              </Link>
            </motion.div>

            {/* Social Proof */}
            <motion.div 
              className="mt-12 pt-8 border-t border-steel-gray/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <p className="text-sm text-medium-gray mb-4">Trusted by riders from</p>
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-6 text-medium-gray/60">
                {["TVS Racing", "Bajaj", "Royal Enfield", "KTM", "Hero"].map((brand) => (
                  <span key={brand} className="font-heading font-bold text-lg">{brand}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={heroImage}
                alt="Professional track training at MMRT"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
              
              {/* Stats Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 border border-steel-gray/10">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="font-stat text-3xl text-racing-black">47</div>
                    <div className="text-xs text-medium-gray uppercase tracking-wide">National Champions</div>
                  </div>
                  <div className="border-l border-r border-steel-gray/20">
                    <div className="font-stat text-3xl text-racing-black">15+</div>
                    <div className="text-xs text-medium-gray uppercase tracking-wide">Years Experience</div>
                  </div>
                  <div>
                    <div className="font-stat text-3xl text-racing-black">94%</div>
                    <div className="text-xs text-medium-gray uppercase tracking-wide">Podium Rate</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div 
              className="absolute -top-4 -right-4 bg-racing-gold text-racing-black px-4 py-2 rounded-full font-heading font-bold text-sm shadow-lg"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Next batch: March 15
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
