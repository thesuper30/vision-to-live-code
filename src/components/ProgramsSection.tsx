import { ArrowRight, Clock, Users, Check } from "lucide-react";
import { Link } from "react-router-dom";
import programLevel1 from "@/assets/program-level1-new.jpg";
import programLevel2 from "@/assets/program-level2.jpg";
import programLevel3 from "@/assets/program-level3-new.jpg";
import programSuperbike from "@/assets/program-superbike-new.jpg";
import programPersonal from "@/assets/program-personal-new.jpg";

const programs = [
  {
    title: "Level 1 Foundation",
    subtitle: "Best for complete beginners",
    description: "Master essential track basics: body positioning, braking fundamentals, and racing lines.",
    price: "₹12,000",
    originalPrice: "₹15,000",
    duration: "2 Days",
    batchSize: "8-10",
    image: programLevel1,
    popular: true,
    badge: "FOUNDATION",
    badgeColor: "bg-electric-cyan text-racing-black",
    includes: ["Bike included", "Safety gear", "FMSCI Level 1 cert"],
    progression: true,
  },
  {
    title: "Level 2 Foundation",
    subtitle: "Advance your fundamentals",
    description: "Build on Level 1 with trail braking, aggressive lean angles, and race craft introduction.",
    price: "₹14,000",
    originalPrice: "₹17,000",
    duration: "2 Days",
    batchSize: "8-10",
    image: programLevel2,
    badge: "FOUNDATION",
    badgeColor: "bg-electric-cyan text-racing-black",
    includes: ["Bike included", "Video analysis", "FMSCI Level 2 cert"],
    requiresLevel: "Requires Level 1",
    progression: true,
  },
  {
    title: "Level 3 Advanced",
    subtitle: "For certified riders",
    description: "Race craft, overtaking strategies, race starts, and competitive techniques.",
    price: "₹19,500",
    originalPrice: "₹22,000",
    duration: "2 Days",
    batchSize: "6-8",
    image: programLevel3,
    badge: "ADVANCED",
    badgeColor: "bg-racing-gold text-racing-black",
    includes: ["Bike included", "Data logging", "License guidance"],
  },
  {
    title: "Superbike School",
    subtitle: "Premium experience",
    description: "High-performance training on 600cc-1000cc superbikes with full telemetry.",
    price: "₹32,000",
    originalPrice: "₹35,000",
    duration: "1 Day",
    batchSize: "4-6",
    image: programSuperbike,
    badge: "PREMIUM",
    badgeColor: "bg-racing-gold text-racing-black",
    includes: ["Premium bike", "Full telemetry", "1-on-1 coaching"],
  },
  {
    title: "One-on-One Coaching",
    subtitle: "Personalized training",
    description: "Customized training with a dedicated national champion coach.",
    price: "₹45,000",
    duration: "Full Day",
    batchSize: "1",
    image: programPersonal,
    badge: "EXCLUSIVE",
    badgeColor: "bg-electric-cyan text-racing-black",
    includes: ["Personal coach", "Custom curriculum", "Video review"],
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-20 bg-racing-black">
      <div className="racing-container">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-3">
            FMSCI Certified Training
          </p>
          <h2 className="text-white mb-4">
            Professional Motorcycle <span className="text-racing-gold">Racing Programs</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            From complete beginners to superbike owners – structured paths for every rider
          </p>
        </div>

        {/* Program Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className={`group bg-light-gray rounded-xl overflow-hidden border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative ${
                program.popular 
                  ? "border-racing-gold/30 ring-1 ring-racing-gold/20" 
                  : "border-white/[0.08] hover:border-racing-gold/30"
              }`}
            >
              {/* Progression connector */}
              {program.progression && index < programs.length - 1 && programs[index + 1]?.progression && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-electric-cyan text-racing-black items-center justify-center text-xs font-bold">
                  →
                </div>
              )}
              {program.requiresLevel && (
                <div className="bg-racing-gold/20 text-racing-gold text-[10px] font-heading font-bold text-center py-1 uppercase tracking-wide">
                  {program.requiresLevel}
                </div>
              )}
              {/* Badge */}
              <div className={`${program.badgeColor} text-center py-1.5 text-xs font-heading font-bold uppercase tracking-wide`}>
                {program.badge}
              </div>
              
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-racing-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs text-white/80 font-medium">{program.subtitle}</p>
                  <h3 className="font-heading font-bold text-lg text-white leading-tight">
                    {program.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="font-body text-steel-gray text-sm mb-4 leading-relaxed line-clamp-2">
                  {program.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 mb-4 text-xs text-steel-gray">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-electric-cyan" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-electric-cyan" />
                    <span>{program.batchSize} riders</span>
                  </div>
                </div>

                {/* Includes */}
                <div className="mb-4 space-y-1.5">
                  {program.includes.slice(0, 3).map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-steel-gray">
                      <Check className="w-3.5 h-3.5 text-racing-gold flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="pt-4 border-t border-white/[0.08]">
                  <div className="flex items-center justify-between">
                    <div>
                      {program.originalPrice && (
                        <span className="text-xs text-medium-gray line-through block">
                          {program.originalPrice}
                        </span>
                      )}
                      <span className="font-stat text-2xl text-racing-gold">{program.price}</span>
                    </div>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 bg-racing-gold text-racing-black font-heading font-semibold text-xs uppercase px-4 py-2.5 rounded-lg hover:bg-racing-gold/90 transition-colors"
                    >
                      Book
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Link 
            to="/programs" 
            className="inline-flex items-center gap-2 text-electric-cyan font-heading font-semibold text-sm uppercase hover:underline"
          >
            Compare all programs in detail
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
