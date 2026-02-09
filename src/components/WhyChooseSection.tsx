import { motion } from "framer-motion";
import { Shield, Users, Trophy, Video, Clock, Award, Target, Zap, GraduationCap } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "FMSCI Certified",
    description: "Official certification for racing license applications",
  },
  {
    icon: Trophy,
    title: "Champion Coaches",
    description: "Learn from 3x national champions with 15+ years experience",
  },
  {
    icon: Users,
    title: "Small Batches",
    description: "Maximum 8-10 riders for personalized attention",
  },
  {
    icon: Clock,
    title: "80% Track Time",
    description: "Maximum riding, minimal classroom. Guaranteed.",
  },
  {
    icon: Video,
    title: "Video Analysis",
    description: "Onboard cameras and pro-level debriefs after each session",
  },
  {
    icon: Shield,
    title: "Full Safety",
    description: "Medical team, gear included, insurance covered",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="py-24 bg-light-gray">
      <div className="racing-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
            Why Mad Rabbit Racing
          </p>
          <h2 className="text-racing-black mb-4">
            What Sets Us Apart
          </h2>
          <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto">
            We don't just teach riding – we build champions with a proven system
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-white rounded-2xl p-8 border border-steel-gray/10 hover:border-electric-cyan/30 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="w-12 h-12 bg-light-gray rounded-xl flex items-center justify-center mb-5">
                <feature.icon className="w-6 h-6 text-electric-cyan" />
              </div>
              <h4 className="font-heading font-bold text-lg text-racing-black mb-2">
                {feature.title}
              </h4>
              <p className="font-body text-medium-gray text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-white rounded-2xl border border-steel-gray/10">
          {[
            { number: "2,500+", label: "Riders Trained" },
            { number: "47", label: "National Champions" },
            { number: "94%", label: "Podium Success Rate" },
            { number: "15+", label: "Years of Excellence" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-stat text-4xl text-racing-black mb-1">{stat.number}</div>
              <div className="text-sm text-medium-gray uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
