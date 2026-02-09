import { Play, ChevronRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-racing.jpg";
import { SpeedLines, MagneticButton, AnimatedCounter } from "./animations";

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const stats = [
    { number: 15, suffix: "+", label: "Years Experience" },
    { number: 2500, suffix: "+", label: "Students Trained" },
    { number: 47, suffix: "", label: "Champions Produced" },
    { number: 94, suffix: "%", label: "Podium Success" },
  ];

  return (
    <section className="relative min-h-screen bg-racing-black overflow-hidden">
      {/* Animated Gradient Mesh Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(195 100% 45% / 0.15) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(40 92% 48% / 0.1) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Speed Lines Effect */}
      <SpeedLines color="cyan" opacity={0.15} />

      {/* Dot Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle, hsl(0 0% 100%) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Hero Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-racing-black/60 via-racing-black/40 to-racing-black" />

      <div className="racing-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen py-32 lg:py-0">
          {/* Left Content - Rev Counter Intro */}
          <motion.div
            className="text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Subtitle */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-sm border border-electric-cyan/20 text-electric-cyan text-sm font-mono uppercase tracking-[0.25em] mb-8">
                <motion.span
                  className="w-2 h-2 rounded-full bg-electric-cyan"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                India's Premier Racing Academy
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              variants={itemVariants}
              className="text-white leading-[0.95] mb-8"
            >
              <span className="block text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold">
                UNLEASH YOUR
              </span>
              <span className="block text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold mt-2">
                <span className="bg-gradient-to-r from-electric-cyan via-[hsl(195,100%,55%)] to-racing-gold bg-clip-text text-transparent">
                  RACING
                </span>{" "}
                POTENTIAL
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="font-body text-lg md:text-xl text-steel-gray/90 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Professional track training from beginner to championship level. 
              Learn from national champions on India's premier racing circuits.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <MagneticButton strength={0.25}>
                <a
                  href="#book"
                  className="group inline-flex items-center gap-3 bg-gradient-to-r from-electric-cyan to-[hsl(195,100%,50%)] text-white font-heading font-bold text-base uppercase tracking-wide px-8 py-4 rounded-xl shadow-[0_8px_32px_hsl(195,100%,45%,0.4)] hover:shadow-[0_12px_40px_hsl(195,100%,45%,0.5)] transition-all duration-300"
                >
                  Book Your Session
                  <motion.span
                    className="inline-block"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.span>
                </a>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <a
                  href="#story"
                  className="group inline-flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-electric-cyan/30 text-white font-heading font-bold text-base uppercase tracking-wide px-8 py-4 rounded-xl hover:bg-electric-cyan/10 hover:border-electric-cyan/50 transition-all duration-300"
                >
                  <Play className="w-5 h-5 fill-current" />
                  Watch Our Story
                </a>
              </MagneticButton>
            </motion.div>

            {/* Session Countdown Card */}
            <motion.div
              variants={itemVariants}
              className="mt-12 inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-white/5 backdrop-blur-md border border-racing-gold/30"
            >
              <div className="flex items-center gap-2">
                <span className="text-steel-gray/80 font-body text-sm uppercase tracking-wide">Next Session In:</span>
                <span className="font-stat text-xl text-racing-gold">12D 05H 23M</span>
              </div>
              <div className="h-8 w-px bg-white/20" />
              <motion.div
                className="flex items-center gap-2 text-success"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="w-2 h-2 rounded-full bg-success" />
                <span className="font-body text-sm font-semibold">8 SPOTS LEFT</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative">
              {/* Decorative frame */}
              <motion.div
                className="absolute -inset-4 rounded-3xl"
                style={{
                  background: "linear-gradient(135deg, hsl(195 100% 45% / 0.3), hsl(40 92% 48% / 0.2))",
                  filter: "blur(40px)",
                }}
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src={heroImage}
                  alt="Professional motorcycle racing action"
                  className="w-full h-auto aspect-[16/10] object-cover"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-racing-black/70 via-transparent to-racing-black/20" />

                {/* Badge */}
                <motion.div
                  className="absolute bottom-6 left-6 flex items-center gap-4 px-5 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-racing-gold to-racing-gold/80 flex items-center justify-center shadow-lg">
                    <span className="font-stat text-2xl text-racing-black">15+</span>
                  </div>
                  <div>
                    <div className="font-heading font-bold text-white text-lg">Years of Excellence</div>
                    <div className="text-sm text-electric-cyan font-medium">FMSCI Certified</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="relative">
          {/* Top border gradient */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric-cyan/50 to-transparent" />
          
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0"
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 5, ease: "linear" }}
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)",
              width: "50%",
            }}
          />
          
          <div className="bg-racing-black/90 backdrop-blur-lg">
            <div className="racing-container py-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className={`text-center ${index < 3 ? "md:border-r md:border-white/10" : ""}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 + index * 0.1, duration: 0.6 }}
                  >
                    <div className="font-stat text-4xl md:text-5xl text-white mb-1">
                      <AnimatedCounter value={stat.number} suffix={stat.suffix} duration={2.5} />
                    </div>
                    <div className="font-body text-sm uppercase tracking-wider text-steel-gray/70">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
