import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Users, Check, ArrowRight, Flag } from "lucide-react";
import programLevel1 from "@/assets/program-level1-new.jpg";
import programLevel3 from "@/assets/program-level3-new.jpg";

const programs = [
  {
    title: "Level 1 & 2 - Foundation Racing",
    subtitle: "Best for complete beginners to intermediate",
    description:
      "Master essential track basics and advance your fundamentals. Complete beginner program covering body positioning, braking, racing lines, trail braking, aggressive lean angles, and race craft introduction. Perfect for riders aged 16+ with zero to basic track experience.",
    price: "₹26,000",
    originalPrice: "₹32,000",
    duration: "4 Days",
    ageGroup: "16+ years",
    skillLevel: "No experience required for Level 1",
    batchSize: "8-10",
    image: programLevel1,
    badge: "FOUNDATION",
    badgeColor: "bg-electric-cyan text-racing-black",
    includes: [
      "Bike included",
      "Safety gear provided",
      "FMSCI Level 1 & 2 certification",
      "Video analysis session",
      "Data logging review",
      "Track lunch & refreshments",
    ],
  },
  {
    title: "Level 3 & 4 - Advanced Racing",
    subtitle: "Race-ready performance for serious competitors",
    description:
      "Advanced race craft, overtaking strategies, and competition preparation. Master race starts, defensive riding, qualifying techniques, and championship-level performance. For serious riders aiming to compete at national and international level.",
    price: "₹33,500",
    originalPrice: "₹41,000",
    duration: "5 Days",
    ageGroup: "16+ years",
    skillLevel: "Level 2 certified required",
    batchSize: "6-8",
    image: programLevel3,
    badge: "ADVANCED",
    badgeColor: "bg-racing-gold text-racing-black",
    includes: [
      "Race-spec bike provided",
      "Professional data analysis",
      "FMSCI Level 3 & 4 certification",
      "Race simulation sessions",
      "Advanced telemetry",
      "Competition strategy coaching",
    ],
  },
];

const ProgramCards = () => {
  return (
    <section className="section-dark">
      <div className="racing-container">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Flag className="w-5 h-5 text-racing-gold" />
            <span className="text-pre-heading">Training Programs</span>
          </div>
          <h2 className="text-foreground mb-4">
            Choose Your <span className="text-gradient-gold">Racing Path</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Structured programs designed to take you from beginner to podium contender
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group racing-card-gold p-0 overflow-hidden"
            >
              {/* Badge */}
              <div
                className={`text-center py-2 text-xs font-heading font-bold uppercase tracking-wide ${program.badgeColor}`}
              >
                {program.badge}
              </div>

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-racing-black/70 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-xs text-foreground/70 font-medium">{program.subtitle}</p>
                  <h3 className="font-heading font-bold text-xl text-foreground leading-tight">
                    {program.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="font-body text-steel-gray text-sm mb-4 leading-relaxed line-clamp-3">
                  {program.description}
                </p>

                {/* Meta Info */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-steel-gray">
                    <Clock className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-steel-gray">
                    <Users className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" />
                    <span>{program.batchSize} riders</span>
                  </div>
                  <div className="text-xs text-steel-gray">
                    <span className="text-electric-cyan font-semibold">Age:</span> {program.ageGroup}
                  </div>
                </div>

                <div className="mb-4 text-xs text-steel-gray">
                  <span className="text-electric-cyan font-semibold">Skill:</span>{" "}
                  {program.skillLevel}
                </div>

                {/* Includes */}
                <div className="mb-5 space-y-1.5">
                  {program.includes.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-steel-gray">
                      <Check className="w-3.5 h-3.5 text-racing-gold flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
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
                    className="inline-flex items-center gap-2 bg-racing-gold text-racing-black font-heading font-semibold text-xs uppercase px-5 py-2.5 rounded-xl hover:shadow-glow-gold transition-all duration-300 hover:-translate-y-0.5"
                  >
                    Enroll Now
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramCards;
