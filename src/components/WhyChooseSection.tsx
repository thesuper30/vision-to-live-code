import { motion } from "framer-motion";
import { Shield, Users, Trophy, Video, Heart, Award, Clock, Target, Zap } from "lucide-react";
import { RevealOnScroll, AnimatedCounter } from "./animations";

const features = [
  {
    number: "01",
    icon: Award,
    title: "FMSCI Accredited",
    description: "Official certification recognized nationwide for racing license applications.",
  },
  {
    number: "02",
    icon: Trophy,
    title: "Expert Coaches",
    description: "Learn from national and international champions with decades of experience.",
  },
  {
    number: "03",
    icon: Users,
    title: "Limited Batch Sizes",
    description: "Maximum 8-10 students for personalized attention and faster learning.",
  },
  {
    number: "04",
    icon: Clock,
    title: "Maximum Track Time",
    description: "80% practical riding, 20% theory – guaranteed on-track experience.",
  },
  {
    number: "05",
    icon: Video,
    title: "Advanced Technology",
    description: "Onboard cameras, data logging, and telemetry analysis for every rider.",
  },
  {
    number: "06",
    icon: Shield,
    title: "Safety First",
    description: "Full safety gear, medical support, and comprehensive insurance included.",
  },
  {
    number: "07",
    icon: Heart,
    title: "Graduate Support",
    description: "Ongoing mentorship and racing career guidance for all alumni.",
  },
  {
    number: "08",
    icon: Zap,
    title: "Returning Perks",
    description: "Special discounts and exclusive track day access for graduates.",
  },
  {
    number: "09",
    icon: Target,
    title: "Championship Path",
    description: "Direct entry to competitive racing programs for top performers.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="py-28 bg-racing-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-40 right-0 w-96 h-96 bg-electric-cyan/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-racing-gold/10 rounded-full blur-3xl" />
      
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric-cyan/50 to-transparent" />
      
      <div className="racing-container relative z-10">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-racing-gold/10 text-racing-gold text-sm font-semibold uppercase tracking-wider mb-6">
            Why Choose Mad Rabbit
          </span>
          <h2 className="text-white mb-6">
            THE <span className="text-gradient-gold">DIFFERENCE</span> IS CLEAR
          </h2>
          <p className="font-body text-lg text-steel-gray/80 max-w-2xl mx-auto leading-relaxed">
            We don't just teach riding. We build champions through proven methodology, 
            cutting-edge technology, and uncompromising safety.
          </p>
        </RevealOnScroll>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <RevealOnScroll key={feature.title} delay={index * 0.05}>
              <motion.div
                className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-electric-cyan/30 transition-all duration-400 overflow-hidden"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                {/* Large faded number */}
                <div className="absolute -top-4 -right-4 font-stat text-8xl text-electric-cyan/5 select-none">
                  {feature.number}
                </div>
                
                {/* Hover line effect */}
                <motion.div
                  className="absolute left-0 top-0 w-1 bg-gradient-to-b from-electric-cyan to-racing-gold rounded-full"
                  initial={{ height: 0 }}
                  whileHover={{ height: "100%" }}
                  transition={{ duration: 0.4 }}
                />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-electric-cyan/20 to-electric-cyan/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-7 h-7 text-electric-cyan" />
                  </div>
                  
                  <h4 className="font-heading font-bold text-lg text-white mb-3 group-hover:text-electric-cyan transition-colors">
                    {feature.title}
                  </h4>
                  <p className="font-body text-steel-gray/80 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
      
      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-racing-gold/50 to-transparent" />
    </section>
  );
};

export default WhyChooseSection;
