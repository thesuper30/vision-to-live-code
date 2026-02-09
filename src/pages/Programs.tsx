import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Clock, Users, Check, X, ArrowRight, ChevronRight } from "lucide-react";
import programLevel1 from "@/assets/program-level1.jpg";
import programLevel3 from "@/assets/program-level3.jpg";
import programSuperbike from "@/assets/program-superbike.jpg";
import programPersonal from "@/assets/program-personal.jpg";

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
        <section className="section-dark">
          <div className="racing-container text-center">
            <span className="text-pre-heading mb-4 block">TRAINING PROGRAMS</span>
            <h1 className="text-white mb-6">
              FIND YOUR <span className="text-electric-cyan">PATH</span>
            </h1>
            <p className="font-body text-xl text-steel-gray max-w-3xl mx-auto">
              From first-time track riders to aspiring champions. Choose the program that matches your goals and skill level.
            </p>
          </div>
        </section>

        {/* Programs Grid */}
        <section className="section-light">
          <div className="racing-container">
            <div className="grid md:grid-cols-2 gap-8">
              {programs.map((program) => (
                <div
                  key={program.id}
                  className={`group bg-white border-[3px] border-racing-black overflow-hidden transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_hsl(195,100%,45%,0.2)] ${
                    program.featured ? "border-t-[6px] border-t-racing-gold" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-electric-cyan text-white font-heading font-semibold text-xs uppercase px-3 py-1">
                        {program.level}
                      </span>
                      {program.featured && (
                        <span className="bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase px-3 py-1">
                          Most Popular
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="font-heading font-bold text-2xl text-racing-black mb-1">
                      {program.title}
                    </h3>
                    <p className="font-body text-electric-cyan font-medium mb-4">{program.subtitle}</p>
                    <p className="font-body text-dark-gray text-sm leading-relaxed mb-6">
                      {program.description}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-6 mb-6 text-medium-gray">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span className="font-body text-sm">{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span className="font-body text-sm">{program.batchSize} students</span>
                      </div>
                    </div>

                    {/* Includes/Excludes */}
                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                      <div>
                        <h5 className="font-heading font-bold text-racing-black mb-2">Includes:</h5>
                        <ul className="space-y-1">
                          {program.includes.slice(0, 3).map((item) => (
                            <li key={item} className="flex items-center gap-2 text-dark-gray">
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
                            <li key={item} className="flex items-center gap-2 text-dark-gray">
                              <X className="w-4 h-4 text-error flex-shrink-0" />
                              <span className="font-body">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between pt-6 border-t border-light-gray">
                      <div>
                        {program.earlyBird && (
                          <span className="font-body text-sm text-medium-gray line-through block">
                            {program.price}
                          </span>
                        )}
                        <div className="font-stat text-3xl text-racing-gold">
                          {program.earlyBird || program.price}
                        </div>
                        {program.earlyBird && (
                          <span className="bg-success text-white font-heading text-xs uppercase px-2 py-0.5">
                            Early Bird
                          </span>
                        )}
                      </div>
                      <Link
                        to={`/programs/${program.id}`}
                        className="btn-primary text-sm px-6 py-3"
                      >
                        Learn More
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
        <section id="compare" className="section-accent">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block">COMPARE PROGRAMS</span>
              <h2 className="text-racing-black">
                CHOOSE <span className="text-racing-gold">WISELY</span>
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-white border-[3px] border-racing-black shadow-[8px_8px_0px_hsl(0,0%,0%,0.1)]">
                <thead>
                  <tr className="bg-racing-black text-white">
                    <th className="p-4 text-left font-heading font-bold uppercase text-sm">Feature</th>
                    <th className="p-4 text-center font-heading font-bold uppercase text-sm border-l border-dark-gray">
                      Level 1 & 2
                    </th>
                    <th className="p-4 text-center font-heading font-bold uppercase text-sm border-l border-dark-gray">
                      Level 3
                    </th>
                    <th className="p-4 text-center font-heading font-bold uppercase text-sm border-l border-dark-gray relative">
                      <span className="absolute -top-3 right-2 bg-racing-gold text-racing-black text-xs px-2 py-0.5 rotate-12">
                        Premium
                      </span>
                      Superbike
                    </th>
                    <th className="p-4 text-center font-heading font-bold uppercase text-sm border-l border-dark-gray">
                      One-on-One
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr
                      key={row.feature}
                      className={index % 2 === 0 ? "bg-white" : "bg-light-gray"}
                    >
                      <td className="p-4 font-body font-semibold text-racing-black border-t border-light-gray">
                        {row.feature}
                      </td>
                      <td className="p-4 text-center border-t border-l border-light-gray">
                        {typeof row.level12 === "boolean" ? (
                          row.level12 ? (
                            <Check className="w-5 h-5 text-electric-cyan mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-error mx-auto" />
                          )
                        ) : (
                          <span className="font-body">{row.level12}</span>
                        )}
                      </td>
                      <td className="p-4 text-center border-t border-l border-light-gray">
                        {typeof row.level3 === "boolean" ? (
                          row.level3 ? (
                            <Check className="w-5 h-5 text-electric-cyan mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-error mx-auto" />
                          )
                        ) : (
                          <span className="font-body">{row.level3}</span>
                        )}
                      </td>
                      <td className="p-4 text-center border-t border-l border-light-gray bg-racing-gold/5">
                        {typeof row.superbike === "boolean" ? (
                          row.superbike ? (
                            <Check className="w-5 h-5 text-electric-cyan mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-error mx-auto" />
                          )
                        ) : (
                          <span className="font-body">{row.superbike}</span>
                        )}
                      </td>
                      <td className="p-4 text-center border-t border-l border-light-gray">
                        {typeof row.oneOnOne === "boolean" ? (
                          row.oneOnOne ? (
                            <Check className="w-5 h-5 text-electric-cyan mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-error mx-auto" />
                          )
                        ) : (
                          <span className="font-body">{row.oneOnOne}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {/* Pricing Row */}
                  <tr className="bg-racing-black text-white">
                    <td className="p-4 font-heading font-bold uppercase">Starting From</td>
                    <td className="p-4 text-center font-stat text-2xl text-electric-cyan border-l border-dark-gray">
                      ₹19,999
                    </td>
                    <td className="p-4 text-center font-stat text-2xl text-electric-cyan border-l border-dark-gray">
                      ₹29,999
                    </td>
                    <td className="p-4 text-center font-stat text-2xl text-racing-gold border-l border-dark-gray">
                      ₹39,999
                    </td>
                    <td className="p-4 text-center font-stat text-2xl text-electric-cyan border-l border-dark-gray">
                      ₹14,999
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-dark">
          <div className="racing-container text-center">
            <h2 className="text-white mb-6">
              READY TO <span className="text-electric-cyan">BEGIN?</span>
            </h2>
            <p className="font-body text-lg text-steel-gray max-w-2xl mx-auto mb-8">
              Still not sure which program is right for you? Contact us for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">
                Book a Session
                <ChevronRight className="w-5 h-5" />
              </Link>
              <a href="https://wa.me/919876543210" className="btn-accent">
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
