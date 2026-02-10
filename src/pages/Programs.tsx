import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Clock, Users, Check, X, ArrowRight, ChevronRight, Sparkles } from "lucide-react";
import programLevel1 from "@/assets/program-level1-new.jpg";
import programLevel3 from "@/assets/program-level3-new.jpg";
import programSuperbike from "@/assets/program-superbike-new.jpg";
import programPersonal from "@/assets/program-personal-new.jpg";

const programs = [
  {
    id: "level-1-2",
    title: "Level 1 & 2",
    subtitle: "Foundation Track School",
    description: "Perfect for beginners. Learn track riding basics, body positioning, braking techniques, and corner mastery in a safe, controlled environment.",
    price: "₹24,999",
    earlyBird: "₹19,999",
    duration: "2 Days",
    batchSize: "12-15",
    level: "Beginner",
    image: programLevel1,
    featured: true,
    includes: ["Professional coaching", "Bike rental", "FMSCI certificate", "F&B included", "Video analysis"],
    excludes: ["Riding gear (rental available)", "Accommodation", "Transport"],
  },
  {
    id: "level-3",
    title: "Level 3",
    subtitle: "Advanced Race School",
    description: "For certified Level 2 graduates. Master race starts, overtaking, racecraft strategies, and competitive racing techniques.",
    price: "₹34,999",
    earlyBird: "₹29,999",
    duration: "2 Days",
    batchSize: "10-12",
    level: "Advanced",
    image: programLevel3,
    includes: ["Advanced coaching", "Bike rental", "FMSCI certificate", "Data telemetry", "1-on-1 review"],
    excludes: ["Riding gear (rental available)", "Accommodation", "Transport"],
  },
  {
    id: "superbike",
    title: "Superbike School",
    subtitle: "Premium Track Experience",
    description: "Designed for superbike owners. Premium coaching with advanced suspension setup, bike optimization, and high-speed techniques.",
    price: "₹44,999",
    earlyBird: "₹39,999",
    duration: "2 Days",
    batchSize: "8-10",
    level: "Premium",
    image: programSuperbike,
    includes: ["Premium coaching", "Suspension workshop", "FMSCI certificate", "Pro video package", "VIP treatment"],
    excludes: ["Bring your own superbike", "Riding gear", "Accommodation"],
  },
  {
    id: "one-on-one",
    title: "One-on-One Coaching",
    subtitle: "Personalized Training",
    description: "Completely personalized program with dedicated instructor. Custom curriculum based on your specific goals and skill level.",
    price: "₹14,999",
    earlyBird: null,
    duration: "Per Session",
    batchSize: "1",
    level: "All Levels",
    image: programPersonal,
    includes: ["Dedicated instructor", "Custom curriculum", "Flexible scheduling", "Video analysis", "Progress tracking"],
    excludes: ["Bike rental (optional)", "Riding gear", "Track fees (varies)"],
  },
];

const comparisonData = [
  { feature: "Duration", level12: "2 Days", level3: "2 Days", superbike: "2 Days", oneOnOne: "Flexible" },
  { feature: "Batch Size", level12: "12-15", level3: "10-12", superbike: "8-10", oneOnOne: "1" },
  { feature: "Bike Included", level12: true, level3: true, superbike: false, oneOnOne: "Optional" },
  { feature: "FMSCI Certificate", level12: true, level3: true, superbike: true, oneOnOne: false },
  { feature: "Video Analysis", level12: true, level3: true, superbike: true, oneOnOne: true },
  { feature: "Data Telemetry", level12: false, level3: true, superbike: true, oneOnOne: "Optional" },
  { feature: "Prerequisite", level12: "None", level3: "Level 2 Cert", superbike: "None", oneOnOne: "None" },
];

const Programs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-racing-black via-dark-gray to-racing-black relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-electric-cyan/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-racing-gold/10 rounded-full blur-3xl" />
          
          <div className="racing-container relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-4 h-4" />
              Training Programs
            </div>
            <h1 className="text-white mb-6">
              FIND YOUR <span className="text-gradient-cyan">PATH</span>
            </h1>
            <p className="font-body text-xl text-steel-gray/80 max-w-3xl mx-auto leading-relaxed">
              From first-time track riders to aspiring champions. Choose the program that matches your goals and skill level.
            </p>
          </div>
        </section>

        {/* Programs Grid */}
        <section id="programs" className="py-24 bg-gradient-to-b from-background to-light-gray/30">
          <div className="racing-container">
            <div className="grid md:grid-cols-2 gap-10">
              {programs.map((program, index) => (
                <div
                  key={program.id}
                  id={program.id}
                  className={`group bg-white rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-2 shadow-premium hover:shadow-premium-xl ${
                    program.featured ? "ring-2 ring-racing-gold" : "border border-steel-gray/10"
                  }`}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-racing-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1.5 rounded-full bg-electric-cyan/90 backdrop-blur-sm text-white font-heading font-semibold text-xs uppercase tracking-wide">
                        {program.level}
                      </span>
                      {program.featured && (
                        <span className="px-3 py-1.5 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-wide shadow-lg">
                          ⭐ Most Popular
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="font-heading font-bold text-2xl text-racing-black mb-1 group-hover:text-electric-cyan transition-colors">
                      {program.title}
                    </h3>
                    <p className="font-body text-electric-cyan font-medium mb-4">{program.subtitle}</p>
                    <p className="font-body text-medium-gray text-sm leading-relaxed mb-6">
                      {program.description}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-6 mb-6 text-medium-gray">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-electric-cyan" />
                        <span className="font-body text-sm">{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-electric-cyan" />
                        <span className="font-body text-sm">{program.batchSize} students</span>
                      </div>
                    </div>

                    {/* Includes/Excludes */}
                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                      <div>
                        <h5 className="font-heading font-bold text-racing-black mb-2">Includes:</h5>
                        <ul className="space-y-1">
                          {program.includes.slice(0, 3).map((item) => (
                            <li key={item} className="flex items-center gap-2 text-medium-gray">
                              <Check className="w-4 h-4 text-electric-cyan flex-shrink-0" />
                              <span className="font-body">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-heading font-bold text-racing-black mb-2">Not Included:</h5>
                        <ul className="space-y-1">
                          {program.excludes.slice(0, 3).map((item) => (
                            <li key={item} className="flex items-center gap-2 text-medium-gray">
                              <X className="w-4 h-4 text-error flex-shrink-0" />
                              <span className="font-body">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between pt-6 border-t border-steel-gray/10">
                      <div>
                        {program.earlyBird && (
                          <span className="font-body text-sm text-medium-gray line-through block">
                            {program.price}
                          </span>
                        )}
                        <div className="font-stat text-3xl text-gradient-gold">
                          {program.earlyBird || program.price}
                        </div>
                        {program.earlyBird && (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-green-500/10 text-green-600 font-heading text-xs uppercase">
                            Early Bird
                          </span>
                        )}
                      </div>
                      <Link
                        to="/contact"
                        className="btn-primary text-sm px-6 py-3"
                      >
                        Book Now
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section id="compare" className="py-24 bg-gradient-to-b from-light-gray/30 to-background">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block">COMPARE PROGRAMS</span>
              <h2 className="text-racing-black">
                CHOOSE <span className="text-gradient-gold">WISELY</span>
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-2xl shadow-premium-lg overflow-hidden">
                <thead>
                  <tr className="bg-gradient-to-r from-racing-black to-dark-gray text-white">
                    <th className="p-5 text-left font-heading font-bold uppercase text-sm">Feature</th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">Level 1 & 2</th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">Level 3</th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm relative">
                      <span className="absolute -top-2 right-4 px-2 py-0.5 rounded-full bg-racing-gold text-racing-black text-xs transform rotate-12">
                        Premium
                      </span>
                      Superbike
                    </th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">One-on-One</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr
                      key={row.feature}
                      className={index % 2 === 0 ? "bg-white" : "bg-light-gray/30"}
                    >
                      <td className="p-5 font-body font-semibold text-racing-black">
                        {row.feature}
                      </td>
                      <td className="p-5 text-center">
                        {typeof row.level12 === "boolean" ? (
                          row.level12 ? (
                            <Check className="w-5 h-5 text-electric-cyan mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-error mx-auto" />
                          )
                        ) : (
                          <span className="font-body text-medium-gray">{row.level12}</span>
                        )}
                      </td>
                      <td className="p-5 text-center">
                        {typeof row.level3 === "boolean" ? (
                          row.level3 ? (
                            <Check className="w-5 h-5 text-electric-cyan mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-error mx-auto" />
                          )
                        ) : (
                          <span className="font-body text-medium-gray">{row.level3}</span>
                        )}
                      </td>
                      <td className="p-5 text-center bg-racing-gold/5">
                        {typeof row.superbike === "boolean" ? (
                          row.superbike ? (
                            <Check className="w-5 h-5 text-electric-cyan mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-error mx-auto" />
                          )
                        ) : (
                          <span className="font-body text-medium-gray">{row.superbike}</span>
                        )}
                      </td>
                      <td className="p-5 text-center">
                        {typeof row.oneOnOne === "boolean" ? (
                          row.oneOnOne ? (
                            <Check className="w-5 h-5 text-electric-cyan mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-error mx-auto" />
                          )
                        ) : (
                          <span className="font-body text-medium-gray">{row.oneOnOne}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {/* Pricing Row */}
                  <tr className="bg-gradient-to-r from-racing-black to-dark-gray text-white">
                    <td className="p-5 font-heading font-bold uppercase">Starting From</td>
                    <td className="p-5 text-center font-stat text-2xl text-gradient-cyan">₹19,999</td>
                    <td className="p-5 text-center font-stat text-2xl text-gradient-cyan">₹29,999</td>
                    <td className="p-5 text-center font-stat text-2xl text-gradient-gold">₹39,999</td>
                    <td className="p-5 text-center font-stat text-2xl text-gradient-cyan">₹14,999</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-white relative overflow-hidden">
          {/* Subtle geometric accents */}
          <div className="absolute top-0 left-0 w-full h-1 bg-electric-cyan" />
          <div className="absolute -top-40 -right-40 w-80 h-80 border border-electric-cyan/10 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 border border-electric-cyan/10 rounded-full" />
          
          <div className="racing-container relative z-10 text-center">
            <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
              Start Your Journey
            </p>
            <h2 className="text-racing-black mb-6">
              READY TO <span className="text-electric-cyan">BEGIN?</span>
            </h2>
            <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto mb-10 leading-relaxed">
              Still not sure which program is right for you? Contact us for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-electric-cyan text-white font-heading font-bold text-sm uppercase tracking-wide px-8 py-4 rounded-lg hover:bg-electric-cyan/90 transition-colors">
                Book a Session
                <ChevronRight className="w-5 h-5" />
              </Link>
              <a href="https://wa.me/919876543210" className="inline-flex items-center gap-2 border-2 border-electric-cyan text-electric-cyan font-heading font-bold text-sm uppercase tracking-wide px-8 py-4 rounded-lg hover:bg-electric-cyan/5 transition-colors">
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Programs;