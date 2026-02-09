import { Shield, Users, Trophy, Video, Heart, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Safety First",
    description: "On-track ambulance, medical team, and comprehensive safety briefings at every session.",
  },
  {
    icon: Users,
    title: "Limited Batch Sizes",
    description: "Maximum 12 students per batch ensures personalized attention and faster learning.",
  },
  {
    icon: Trophy,
    title: "Champion Coaches",
    description: "Learn from national champions with decades of racing and coaching experience.",
  },
  {
    icon: Video,
    title: "Video Analysis",
    description: "Onboard cameras and professional video review to perfect your technique.",
  },
  {
    icon: Heart,
    title: "Lifetime Support",
    description: "Join our alumni network for ongoing mentorship, discounts, and community events.",
  },
  {
    icon: Award,
    title: "FMSCI Certified",
    description: "Receive official certification recognized for racing license applications.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="section-accent">
      <div className="racing-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-pre-heading mb-4 block">WHY CHOOSE MAD RABBIT</span>
          <h2 className="text-racing-black mb-6">
            THE <span className="text-racing-gold">DIFFERENCE</span> IS CLEAR
          </h2>
          <p className="font-body text-lg text-dark-gray max-w-2xl mx-auto">
            We don't just teach riding. We build champions through proven methodology, cutting-edge technology, and uncompromising safety.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-white border-[3px] border-racing-black p-8 transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_hsl(195,100%,45%,0.2)]"
            >
              <div className="w-16 h-16 bg-racing-black border-2 border-racing-black flex items-center justify-center mb-6 group-hover:bg-electric-cyan transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-electric-cyan group-hover:text-white transition-colors duration-300" />
              </div>
              <h4 className="font-heading font-bold text-xl text-racing-black mb-3">
                {feature.title}
              </h4>
              <p className="font-body text-dark-gray leading-relaxed">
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
