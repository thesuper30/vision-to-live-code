import { Shield, Users, Trophy, Video, Heart, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Safety First",
    description: "On-track ambulance, medical team, and comprehensive safety briefings at every session.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users,
    title: "Limited Batch Sizes",
    description: "Maximum 12 students per batch ensures personalized attention and faster learning.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Trophy,
    title: "Champion Coaches",
    description: "Learn from national champions with decades of racing and coaching experience.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Video,
    title: "Video Analysis",
    description: "Onboard cameras and professional video review to perfect your technique.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Heart,
    title: "Lifetime Support",
    description: "Join our alumni network for ongoing mentorship, discounts, and community events.",
    color: "from-red-500 to-rose-500",
  },
  {
    icon: Award,
    title: "FMSCI Certified",
    description: "Receive official certification recognized for racing license applications.",
    color: "from-electric-cyan to-blue-500",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-light-gray/50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-40 right-0 w-80 h-80 bg-electric-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-racing-gold/5 rounded-full blur-3xl" />
      
      <div className="racing-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-pre-heading mb-4 block">WHY CHOOSE MAD RABBIT</span>
          <h2 className="text-racing-black mb-6">
            THE <span className="text-gradient-gold">DIFFERENCE</span> IS CLEAR
          </h2>
          <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto leading-relaxed">
            We don't just teach riding. We build champions through proven methodology, cutting-edge technology, and uncompromising safety.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-white rounded-2xl p-8 shadow-premium hover:shadow-premium-xl transition-all duration-400 hover:-translate-y-1 border border-steel-gray/10 hover:border-electric-cyan/20"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="font-heading font-bold text-xl text-racing-black mb-3 group-hover:text-electric-cyan transition-colors">
                {feature.title}
              </h4>
              <p className="font-body text-medium-gray leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;