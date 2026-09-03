import { ArrowRight, CheckCircle2, Star, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef, useEffect, useState, useCallback } from "react";
import heroImage from "@/assets/hero-new.jpg";
import nowEnrolling from "@/assets/now-enrolling.png.asset.json";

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
        className="absolute h-px bg-racing-gold/15"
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
        className="absolute w-1 h-1 rounded-full bg-racing-gold/20"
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

// Glitch text effect - yellow accent
const GlitchText = ({ children }: { children: string }) => (
  <span className="relative inline-block">
    <span className="relative z-10 text-racing-gold">{children}</span>
    <motion.span
      className="absolute top-0 left-0 text-racing-gold/30 z-0"
      animate={{
        x: [0, -3, 2, 0],
        y: [0, 1, -1, 0],
      }}
      transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3 }}
    >
      {children}
    </motion.span>
    <motion.span
      className="absolute top-0 left-0 text-electric-cyan/20 z-0"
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
    "Certified Professional Training",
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
    <section ref={sectionRef} className="relative min-h-screen bg-racing-black pt-28 lg:pt-24 overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity: bgOpacity }}
      >
        <div className="absolute inset-0 bg-racing-black" />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(ellipse at 20% 50%, hsl(42 98% 55% / 0.06) 0%, transparent 60%)",
              "radial-gradient(ellipse at 80% 50%, hsl(191 100% 50% / 0.08) 0%, transparent 60%)",
              "radial-gradient(ellipse at 50% 80%, hsl(42 98% 55% / 0.05) 0%, transparent 60%)",
              "radial-gradient(ellipse at 20% 50%, hsl(42 98% 55% / 0.06) 0%, transparent 60%)",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Racing track pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 40px, hsl(42 98% 55%) 40px, hsl(42 98% 55%) 41px)`,
        }}
      />

      {/* Geometric circle accents */}
      <div className="absolute -top-40 -right-40 w-80 h-80 border border-racing-gold/10 rounded-full" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-electric-cyan/10 rounded-full" />
      <div className="absolute top-1/3 right-10 w-40 h-40 border border-racing-gold/5 rounded-full" />

      {/* Speed lines */}
      <SpeedLines />

      {/* Particles */}
      <Particles />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-racing-gold" />

      <div className="racing-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center min-h-screen py-8 lg:py-24">
          {/* Left Content */}
          <motion.div
            className="text-center lg:text-left"
            style={{ y: textY }}
          >

            {/* Now Enrolling Button */}
            <motion.div
              className="mb-5 flex justify-center lg:justify-start"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Link to="/events" aria-label="View latest upcoming events">
                <motion.img
                  src={nowEnrolling.url}
                  alt="Now Enrolling"
                  className="h-10 sm:h-12 w-auto cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                />
              </Link>
            </motion.div>

            {/* Main Headline */}
            <div className="mb-6">
              <motion.span
                className="block text-white leading-[1.05] font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
              >
                Premier Motorcycle
              </motion.span>
              <motion.span
                className="block font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.05]"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
              >
                <GlitchText>Racing Academy</GlitchText>
              </motion.span>
              <motion.span
                className="block text-white leading-[1.05] font-heading font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5, type: "spring", stiffness: 200 }}
              >
                & <span className="text-electric-cyan">Training in India</span>
              </motion.span>
            </div>

            {/* Rating Badge */}
            <motion.div
              className="flex items-center gap-3 mb-8 justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <div className="flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-3 rounded-xl bg-racing-gold/10 border border-racing-gold/30">
                <div className="flex -space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-racing-gold text-racing-gold" />
                  ))}
                </div>
                <span className="font-stat text-xl sm:text-2xl text-racing-gold ml-1">4.9</span>
                <span className="text-steel-gray text-xs sm:text-sm">/5</span>
              </div>
              <span className="text-xs sm:text-sm text-steel-gray font-medium">Based on 2,500+ riders</span>
            </motion.div>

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
                  className="flex items-center gap-2 text-sm text-steel-gray"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + i * 0.15, type: "spring", stiffness: 300 }}
                >
                  <CheckCircle2 className="w-5 h-5 text-racing-gold" />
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
                  className="inline-flex items-center justify-center gap-2 bg-racing-gold text-racing-black font-heading font-semibold text-sm sm:text-base uppercase tracking-wide px-6 sm:px-8 py-3 sm:py-4 rounded-xl relative overflow-hidden group cursor-pointer w-full sm:w-auto"
                  whileHover={{ scale: 1.03, boxShadow: "0 0 40px hsl(42 98% 55% / 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Racing stripe animation on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                    initial={{ x: "-200%" }}
                    whileHover={{ x: "200%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10">Book Your Event</span>
                  <ArrowRight className="w-5 h-5 relative z-10" />
                </motion.div>
              </Link>
              <Link to="/events">
                <motion.div
                  className="inline-flex items-center justify-center gap-2 font-heading font-semibold text-sm sm:text-base uppercase tracking-wide px-6 sm:px-8 py-3 sm:py-4 rounded-xl border-2 border-electric-cyan text-electric-cyan cursor-pointer transition-all duration-300 hover:bg-electric-cyan hover:text-racing-black w-full sm:w-auto"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Upcoming Events
                </motion.div>
              </Link>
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
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.08]">
              <div className="relative">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  poster={heroImage}
                  className="w-full h-auto aspect-[4/3] object-cover"
                >
                  <source src="/videos/hero-video.mp4" type="video/mp4" />
                </video>
                {/* Subtle edge overlay */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(90deg, hsl(42 98% 55% / 0.08) 0%, transparent 15%, transparent 85%, hsl(191 100% 50% / 0.08) 100%)",
                  }}
                />
              </div>
            </div>

            {/* Stats Card below video */}
            <motion.div
              ref={statsRef}
              className="mt-4 bg-dark-gray/95 backdrop-blur-sm rounded-xl p-6 border border-white/[0.08] cursor-default"
              style={{ rotateX, rotateY, transformPerspective: 600 }}
              onMouseMove={handleStatsTilt}
              onMouseLeave={handleStatsLeave}
              whileHover={{ boxShadow: "0 20px 60px hsl(42 98% 55% / 0.15)" }}
            >
              <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
                <div>
                  <motion.div
                    className="font-stat text-2xl sm:text-3xl text-racing-gold"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={statsInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.2, type: "spring" }}
                  >
                    {championsCount}
                  </motion.div>
                  <div className="text-[10px] sm:text-xs text-steel-gray uppercase tracking-wide">National Champions</div>
                </div>
                <div className="border-l border-r border-white/[0.08]">
                  <motion.div
                    className="font-stat text-2xl sm:text-3xl text-racing-gold"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={statsInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.4, type: "spring" }}
                  >
                    {yearsCount}+
                  </motion.div>
                  <div className="text-[10px] sm:text-xs text-steel-gray uppercase tracking-wide">Years Experience</div>
                </div>
                <div>
                  <motion.div
                    className="font-stat text-2xl sm:text-3xl text-racing-gold"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={statsInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.6, type: "spring" }}
                  >
                    {podiumCount}%
                  </motion.div>
                  <div className="text-[10px] sm:text-xs text-steel-gray uppercase tracking-wide">Podium Rate</div>
                </div>
              </div>
            </motion.div>

            {/* Floating Badge with pulse glow */}
            <motion.div
              className="absolute -top-4 -right-4 bg-racing-gold text-racing-black px-4 py-2 rounded-full font-heading font-bold text-sm shadow-lg"
              animate={{
                y: [0, -5, 0],
                boxShadow: [
                  "0 4px 15px hsl(42 98% 55% / 0.3)",
                  "0 8px 30px hsl(42 98% 55% / 0.5)",
                  "0 4px 15px hsl(42 98% 55% / 0.3)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Next batch: March 15
            </motion.div>

            {/* Decorative circle accent */}
            <motion.div
              className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full border-4 border-dashed border-racing-gold/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator - hidden on mobile to avoid overlap with stats */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 cursor-pointer z-20 hidden lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
      >
        <span className="text-xs uppercase tracking-widest text-steel-gray/60 font-heading">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-racing-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
