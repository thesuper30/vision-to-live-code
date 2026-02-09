import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { RevealOnScroll, ThrottleTwistCard, ShimmerEffect } from "./animations";
import ProgramCard from "./ProgramCard";
import programLevel1 from "@/assets/program-level1.jpg";
import programLevel3 from "@/assets/program-level3.jpg";
import programSuperbike from "@/assets/program-superbike.jpg";
import programPersonal from "@/assets/program-personal.jpg";

const programs = [
  {
    title: "Level 1 & 2",
    description:
      "Foundation track school for beginners. Learn track riding basics, body positioning, braking techniques, and corner mastery.",
    price: "₹18,000",
    earlyBird: "₹16,000",
    duration: "2 Days",
    level: "Beginner",
    image: programLevel1,
    featured: true,
  },
  {
    title: "Level 3 Advanced",
    description:
      "Advanced race school for certified riders. Master race starts, overtaking, racecraft, and competitive racing tactics.",
    price: "₹22,000",
    earlyBird: "₹19,500",
    duration: "2 Days",
    level: "Advanced",
    image: programLevel3,
  },
  {
    title: "Superbike School",
    description:
      "Premium coaching for superbike owners. Advanced suspension setup, bike optimization, and high-speed techniques.",
    price: "₹35,000",
    earlyBird: "₹32,000",
    duration: "1 Day",
    level: "Premium",
    image: programSuperbike,
  },
  {
    title: "One-on-One Coaching",
    description:
      "Personalized training with dedicated instructor. Custom curriculum based on your goals and skill level.",
    price: "₹45,000",
    duration: "Custom",
    level: "Personal",
    image: programPersonal,
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-28 bg-gradient-to-b from-background via-light-gray/30 to-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-electric-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-racing-gold/5 rounded-full blur-3xl" />
      
      <div className="racing-container relative z-10">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-16">
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-cyan/10 text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="w-2 h-2 rounded-full bg-electric-cyan" />
            Training Programs
          </motion.span>
          <h2 className="text-racing-black mb-6">
            CHOOSE YOUR <span className="text-gradient-cyan">PATH</span>
          </h2>
          <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto leading-relaxed">
            From first lap to podium finish – we've got your journey covered
          </p>
        </RevealOnScroll>

        {/* Program Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {programs.map((program, index) => (
            <RevealOnScroll key={program.title} delay={index * 0.1}>
              <ThrottleTwistCard glowColor={program.featured ? "gold" : "cyan"}>
                <ProgramCard {...program} />
              </ThrottleTwistCard>
            </RevealOnScroll>
          ))}
        </div>

        {/* CTA */}
        <RevealOnScroll className="text-center" delay={0.4}>
          <Link 
            to="/programs" 
            className="inline-flex items-center gap-2 font-heading font-semibold text-base uppercase tracking-wide text-racing-black hover:text-electric-cyan transition-colors group"
          >
            Compare All Programs
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default ProgramsSection;
