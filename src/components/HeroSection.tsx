import { ArrowRight, CheckCircle2, Star, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef, useEffect, useState, useCallback } from "react";
import heroImage from "@/assets/hero-new.jpg";

// Animated counter hook
const useCounter = (target: number, duration = 2000, inView: boolean) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, inView]);
  return count;
};

// Speed lines background component
const SpeedLines = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(12)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute h-px bg-electric-cyan/15"
        style={{
          top: `${8 + i * 8}%`,
          left: "-10%",
          width: `${30 + Math.random() * 40}%`,
        }}
        animate={{
          x: ["-100%", "300%"],
          opacity: [0, 0.5, 0],
        }}
        transition={{
          duration: 2 + Math.random() * 2,
          repeat: Infinity,
          delay: Math.random() * 3,
          ease: "linear",
        }}
      />
    ))}
  </div>
);

// Floating particles
const Particles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 rounded-full bg-electric-cyan/20"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          y: [0, -80, 0],
          x: [0, Math.random() * 40 - 20, 0],
          opacity: [0, 0.6, 0],
          scale: [0, 1.5, 0],
        }}
        transition={{
          duration: 4 + Math.random() * 4,
          repeat: Infinity,
          delay: Math.random() * 5,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
);

// Glitch text effect - white and blue only
const GlitchText = ({ children }: { children: string }) => (
  <span className="relative inline-block">
    <span className="relative z-10 text-electric-cyan">{children}</span>
    <motion.span
      className="absolute top-0 left-0 text-electric-cyan/30 z-0"
      animate={{
        x: [0, -3, 2, 0],
        y: [0, 1, -1, 0],
      }}
      transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3 }}
    >
      {children}
    </motion.span>
    <motion.span
      className="absolute top-0 left-0 text-white/20 z-0"
      animate={{
        x: [0, 3, -2, 0],
        y: [0, -1, 1, 0],
      }}
      transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3, delay: 0.05 }}
    >
      {children}
    </motion.span>
  </span>
);

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.6]);

  const championsCount = useCounter(47, 2000, statsInView);
  const yearsCount = useCounter(15, 1800, statsInView);
  const podiumCount = useCounter(94, 2200, statsInView);

  const benefits = [
    "FMSCI Certified Training",
    "National Champion Coaches",
    "2,500+ Riders Trained",
  ];

  // Tilt effect for stats card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 300, damping: 30 });

  const handleStatsTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [mouseX, mouseY]);

  const handleStatsLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-white pt-24 lg:pt-0 overflow-hidden">
      {/* Animated gradient background - white and blue */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity: bgOpacity }}
      >
        <div className="absolute inset-0 bg-white" />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(ellipse at 20% 50%, hsl(195 100% 45% / 0.06) 0%, transparent 60%)",
              "radial-gradient(ellipse at 80% 50%, hsl(195 100% 45% / 0.08) 0%, transparent 60%)",
              "radial-gradient(ellipse at 50% 80%, hsl(195 100% 45% / 0.05) 0%, transparent 60%)",
              "radial-gradient(ellipse at 20% 50%, hsl(195 100% 45% / 0.06) 0%, transparent 60%)",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Racing track pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 40px, hsl(195 100% 45%) 40px, hsl(195 100% 45%) 41px)`,
        }}
      />

      {/* Geometric circle accents */}
      <div className="absolute -top-40 -right-40 w-80 h-80 border border-electric-cyan/10 rounded-full" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-electric-cyan/10 rounded-full" />
      <div className="absolute top-1/3 right-10 w-40 h-40 border border-electric-cyan/5 rounded-full" />

      {/* Speed lines */}
      <SpeedLines />

      {/* Particles */}
      <Particles />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-electric-cyan" />

      <div className="racing-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen py-20 lg:py-0">
          {/* Left Content */}
          <motion.div
            className="text-center lg:text-left"
            style={{ y: textY }}
          >
            {/* Trust Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-cyan/5 border border-electric-cyan/15 mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-electric-cyan text-electric-cyan" />
                ))}
              </div>
              <span className="text-sm font-medium text-racing-black">
                Rated 4.9/5 by 247 graduates
              </span>
            </motion.div>

            {/* Main Headline */}
            <div className="mb-6">
              <motion.span
                className="block text-racing-black leading-[1.05] font-heading font-bold text-5xl md:text-6xl lg:text-7xl"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
              >
                Transform Your
              </motion.span>
              <motion.span
                className="block font-heading font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.05]"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
              >
                <GlitchText>Racing Skills</GlitchText>
              </motion.span>
              <motion.span
                className="block text-racing-black leading-[1.05] font-heading font-bold text-5xl md:text-6xl lg:text-7xl"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5, type: "spring", stiffness: 200 }}
              >
                In Just <span className="text-electric-cyan">2 Days</span>
              </motion.span>
            </div>

            {/* Subheadline */}
            <motion.p
              className="font-body text-lg md:text-xl text-medium-gray mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              India's only FMSCI-certified track school with a 94% podium success rate.
              Join 2,500+ riders who've accelerated their motorsport journey with us.
            </motion.p>

            {/* Benefits List */}
            <motion.div
              className="flex flex-wrap justify-center lg:justify-start gap-4 mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
            >
              {benefits.map((benefit, i) => (
                <motion.div
                  key={benefit}
                  className="flex items-center gap-2 text-sm text-racing-black"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + i * 0.15, type: "spring", stiffness: 300 }}
                >
                  <CheckCircle2 className="w-5 h-5 text-electric-cyan" />
                  <span className="font-medium">{benefit}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
            >
              <Link to="/contact">
                <motion.div
                  className="inline-flex items-center justify-center gap-2 bg-electric-cyan text-white font-heading font-bold text-base uppercase tracking-wide px-8 py-4 rounded-xl relative overflow-hidden group cursor-pointer"
                  whileHover={{ scale: 1.03, boxShadow: "0 0 40px hsl(195 100% 45% / 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Racing stripe animation on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                    initial={{ x: "-200%" }}
                    whileHover={{ x: "200%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10">Book Your Session – ₹16,000</span>
                  <ArrowRight className="w-5 h-5 relative z-10" />
                </motion.div>
              </Link>
              <Link to="/programs">
                <motion.div
                  className="inline-flex items-center justify-center gap-2 font-heading font-bold text-base uppercase tracking-wide px-8 py-4 rounded-xl border-2 border-electric-cyan/20 text-racing-black cursor-pointer transition-all duration-300 hover:bg-electric-cyan hover:text-white hover:border-electric-cyan"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View All Programs
                </motion.div>
              </Link>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              className="mt-12 pt-8 border-t border-electric-cyan/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <p className="text-sm text-medium-gray mb-4">Trusted by riders from</p>
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-6 text-medium-gray/40">
                {["TVS Racing", "Bajaj", "Royal Enfield", "KTM", "Hero"].map((brand) => (
                  <span key={brand} className="font-heading font-bold text-lg hover:text-electric-cyan transition-colors">{brand}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="relative"
            style={{ y: imageY }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-electric-cyan/10">
              <div className="relative">
                <img
                  src={heroImage}
                  alt="Professional track training at MMRT"
                  className="w-full h-auto aspect-[4/3] object-cover"
                />
                {/* Subtle blue edge overlay */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(90deg, hsl(195 100% 45% / 0.08) 0%, transparent 15%, transparent 85%, hsl(195 100% 45% / 0.08) 100%)",
                  }}
                />
              </div>

              {/* Stats Card with tilt */}
              <motion.div
                ref={statsRef}
                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 border border-electric-cyan/10 cursor-default"
                style={{ rotateX, rotateY, transformPerspective: 600 }}
                onMouseMove={handleStatsTilt}
                onMouseLeave={handleStatsLeave}
                whileHover={{ boxShadow: "0 20px 60px hsl(195 100% 45% / 0.15)" }}
              >
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <motion.div
                      className="font-stat text-3xl text-electric-cyan"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={statsInView ? { scale: 1, opacity: 1 } : {}}
                      transition={{ delay: 0.2, type: "spring" }}
                    >
                      {championsCount}
                    </motion.div>
                    <div className="text-xs text-medium-gray uppercase tracking-wide">National Champions</div>
                  </div>
                  <div className="border-l border-r border-electric-cyan/15">
                    <motion.div
                      className="font-stat text-3xl text-electric-cyan"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={statsInView ? { scale: 1, opacity: 1 } : {}}
                      transition={{ delay: 0.4, type: "spring" }}
                    >
                      {yearsCount}+
                    </motion.div>
                    <div className="text-xs text-medium-gray uppercase tracking-wide">Years Experience</div>
                  </div>
                  <div>
                    <motion.div
                      className="font-stat text-3xl text-electric-cyan"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={statsInView ? { scale: 1, opacity: 1 } : {}}
                      transition={{ delay: 0.6, type: "spring" }}
                    >
                      {podiumCount}%
                    </motion.div>
                    <div className="text-xs text-medium-gray uppercase tracking-wide">Podium Rate</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Floating Badge with pulse glow - blue only */}
            <motion.div
              className="absolute -top-4 -right-4 bg-electric-cyan text-white px-4 py-2 rounded-full font-heading font-bold text-sm shadow-lg"
              animate={{
                y: [0, -5, 0],
                boxShadow: [
                  "0 4px 15px hsl(195 100% 45% / 0.3)",
                  "0 8px 30px hsl(195 100% 45% / 0.5)",
                  "0 4px 15px hsl(195 100% 45% / 0.3)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Next batch: March 15
            </motion.div>

            {/* Decorative circle accent */}
            <motion.div
              className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full border-4 border-dashed border-electric-cyan/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
      >
        <span className="text-xs uppercase tracking-widest text-medium-gray/60 font-heading">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-electric-cyan" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
