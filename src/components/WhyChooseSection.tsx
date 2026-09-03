import { Shield, Users, Trophy, Video, Clock, Award } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Certified Training",
    description: "Official certification for racing license applications",
  },
  {
    icon: Trophy,
    title: "Champion Coaches",
    description: "Learn from an 8-time national champion with 15+ years experience",
  },
  {
    icon: Users,
    title: "Small Batches",
    description: "10–15 riders per batch for personalized attention",
  },
  {
    icon: Clock,
    title: "Max Track Time",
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

const stats = [
  { number: "120+", label: "Track Days Annually" },
  { number: "100+", label: "Riders Trained Annually" },
  { number: "8x", label: "National Champion (Founder)" },
  { number: "3,000+", label: "Annual On-Ground Participants" },
];

const WhyChooseSection = () => {
  return (
    <section className="py-20 bg-dark-gray">
      <div className="racing-container">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            Why Mad Rabbit Racing
          </p>
          <h2 className="text-white mb-4">
            Transform From Aspiring Rider to <span className="text-racing-gold">Track Champion</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Comprehensive training that develops racecraft, technique, and champion mindset
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-light-gray rounded-xl p-6 border border-white/[0.08] hover:border-racing-gold/30 transition-colors"
            >
              <div className="w-11 h-11 bg-racing-gold rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-racing-black" />
              </div>
              <h4 className="font-heading font-bold text-white mb-2">
                {feature.title}
              </h4>
              <p className="font-body text-steel-gray text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-light-gray rounded-xl border border-white/[0.08]">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-stat text-3xl md:text-4xl text-racing-gold mb-1">{stat.number}</div>
              <div className="text-xs md:text-sm text-steel-gray uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
