import { motion } from "framer-motion";
import { ArrowRight, Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";
import programLevel1 from "@/assets/program-level1.jpg";
import programLevel3 from "@/assets/program-level3.jpg";
import programSuperbike from "@/assets/program-superbike.jpg";
import programPersonal from "@/assets/program-personal.jpg";

const programs = [
  {
    title: "Level 1 & 2 Foundation",
    subtitle: "Best for beginners",
    description: "Master track fundamentals: body positioning, braking, cornering, and racing lines. Perfect first step into motorsport.",
    price: "₹16,000",
    originalPrice: "₹18,000",
    duration: "2 Days",
    batchSize: "8-10 riders",
    image: programLevel1,
    popular: true,
    includes: ["Bike included", "Safety gear", "FMSCI certificate", "Lunch & refreshments"],
  },
  {
    title: "Level 3 Advanced",
    subtitle: "For certified riders",
    description: "Race craft, overtaking strategies, race starts, and competitive techniques. Prepare for actual racing championships.",
    price: "₹19,500",
    originalPrice: "₹22,000",
    duration: "2 Days",
    batchSize: "6-8 riders",
    image: programLevel3,
    includes: ["Bike included", "Video analysis", "Data logging", "Race license guidance"],
  },
  {
    title: "Superbike School",
    subtitle: "Premium experience",
    description: "High-performance training on 600cc-1000cc superbikes. Advanced suspension, throttle control, and track mastery.",
    price: "₹32,000",
    originalPrice: "₹35,000",
    duration: "1 Day",
    batchSize: "4-6 riders",
    image: programSuperbike,
    includes: ["Premium bike", "Full telemetry", "1-on-1 coaching", "Pro-level debrief"],
  },
  {
    title: "One-on-One Coaching",
    subtitle: "Personalized training",
    description: "Customized training with a dedicated national champion coach. Tailored to your specific goals and riding style.",
    price: "₹45,000",
    duration: "Full Day",
    batchSize: "Just you",
    image: programPersonal,
    includes: ["Personal coach", "Custom curriculum", "Video review", "Ongoing support"],
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-24 bg-white">
      <div className="racing-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
            Training Programs
          </p>
          <h2 className="text-racing-black mb-4">
            Find Your Perfect Program
          </h2>
          <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto">
            From complete beginners to superbike owners – we have a structured path for every rider
          </p>
        </div>

        {/* Program Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              className={`group bg-white rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                program.popular 
                  ? "border-electric-cyan" 
                  : "border-steel-gray/20 hover:border-steel-gray/40"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {program.popular && (
                <div className="bg-electric-cyan text-white text-center py-2 text-sm font-heading font-bold uppercase tracking-wide">
                  Most Popular Choice
                </div>
              )}
              
              <div className="grid md:grid-cols-2">
                {/* Image */}
                <div className="relative h-64 md:h-full overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  <p className="text-sm text-electric-cyan font-medium mb-1">{program.subtitle}</p>
                  <h3 className="font-heading font-bold text-2xl text-racing-black mb-3">
                    {program.title}
                  </h3>
                  <p className="font-body text-medium-gray text-sm mb-6 leading-relaxed">
                    {program.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-6 mb-6 text-sm text-medium-gray">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{program.batchSize}</span>
                    </div>
                  </div>

                  {/* Includes */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {program.includes.map((item) => (
                        <span 
                          key={item} 
                          className="px-3 py-1 bg-light-gray rounded-full text-xs text-racing-black font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-6 border-t border-steel-gray/20">
                    <div>
                      {program.originalPrice && (
                        <span className="text-sm text-medium-gray line-through mr-2">
                          {program.originalPrice}
                        </span>
                      )}
                      <span className="font-stat text-3xl text-racing-black">{program.price}</span>
                    </div>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 bg-racing-black text-white font-heading font-semibold text-sm uppercase px-6 py-3 rounded-lg hover:bg-racing-black/90 transition-colors"
                    >
                      Book Now
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Link 
            to="/programs" 
            className="inline-flex items-center gap-2 text-electric-cyan font-heading font-semibold uppercase hover:underline"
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
