import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Clock, Users, Check, X, ArrowRight, ChevronRight, Shield, Calendar, Zap } from "lucide-react";
import programLevel1 from "@/assets/program-level1-new.jpg";
import programLevel3 from "@/assets/program-level3-new.jpg";
import programSuperbike from "@/assets/program-superbike-new.jpg";
import programPersonal from "@/assets/program-personal-new.jpg";
import programsHero from "@/assets/programs-hero.jpg";

const programs = [
  {
    id: "level-1-2",
    detailRoute: "/courses/street-riding-foundation",
    title: "Level 1, Level 2 – Riding Foundations",
    subtitle: "Reset Your Riding Fundamentals",
    description: "This is where we reset your riding fundamentals. We drill into core skills — body position, racing lines, vision, counter steering, throttle and brake control to ensure you learn (or relearn) them correctly. Each skill is broken down into practical drills and real-time coaching. This is the launchpad for every rider who's serious about improvement.",
    price: "₹24,000",
    earlyBird: "Level 1: ₹12,000 | Level 2: ₹14,000",
    duration: "4 Days (2 per level)",
    batchSize: "8-10",
    level: "Beginner → Intermediate",
    image: programLevel1,
    featured: true,
    badge: "FOUNDATION",
    badgeColor: "bg-electric-cyan",
    includes: ["Professional coaching", "Bike rental", "FMSCI Level 1 & 2 certificate", "Safety gear provided", "Meals included"],
    excludes: ["Accommodation", "Transport"],
    learns: ["Basic body position", "Racing lines & cornering arcs", "Vision and target focus", "Counter steering mechanics", "Throttle and brake control fundamentals"],
    closingLine: "Learn right. Unlearn wrong. Ride with clarity and confidence. This is where your MadRabbit journey begins.",
    prerequisites: ["Valid driving license", "1+ year street experience", "Age 18+", "Medically fit"],
    videoAnalysis: {
      subHeading: "What Sets Our Foundation Apart — Structured Progression",
      description: "Unlike generic riding courses, our Level 1 & 2 program follows a battle-tested curriculum refined over years of national-level coaching. Every drill is sequenced to build on the last — so your skills compound, not just accumulate. We use real-time coach feedback, structured lap reviews, and progressive challenges to ensure you don't just learn skills — you own them. By the end, you'll ride with the confidence and control of someone who's been doing this far longer.",
      covers: ["Progressive skill-building drills", "Real-time coach feedback each session", "Structured lap reviews and debrief", "Confidence-building track exercises", "Foundation for advanced certifications"],
    },
  },
  {
    id: "level-3-4",
    detailRoute: "/track-riding-training",
    title: "Level Three – Advanced Riding Techniques",
    subtitle: "Personalized Advanced Training",
    description: "Level Three is all about refining your control, but it's never one-size-fits-all. We personalize this stage for every rider, knowing you come from different schools, backgrounds, and experiences. We step into your riding shoes to guide you toward becoming the best track rider you can be. We sharpen advanced body position, teach trail braking, explore varied lines, and introduce racecraft, so you're prepared, not just for speed, but for full control in any scenario.",
    price: "₹34,999",
    earlyBird: "₹19,500",
    duration: "2 Days",
    batchSize: "6-8",
    level: "Advanced",
    image: programLevel3,
    badge: "ADVANCED",
    badgeColor: "bg-racing-gold",
    includes: ["Advanced coaching", "Bike rental", "FMSCI certificate", "Data telemetry", "1-on-1 review"],
    excludes: ["Riding gear (rental available)", "Accommodation", "Transport"],
    learns: ["Personalized advanced body position work", "Trail braking mastery", "Multiple line options for different corners", "Racecraft fundamentals adapted to your style", "Consistency and precision under all conditions"],
    closingLine: "No matter where you start, we help you master the next level of your riding.",
    requiresLevel: "Requires Level 1 & 2 Foundation",
    videoAnalysis: {
      subHeading: "What Makes It Different — Video Analysis",
      description: "Level Three isn't just about what you feel — it's about what you see. Alongside advanced body positioning, trail braking, line exploration, and racecraft foundations, we incorporate personalized video sessions. Our coaches follow you, record your rides, and break down exactly what you're doing. Seeing yourself from a third-person perspective accelerates your learning. The goal? To make you the best track version of yourself as quickly as possible.",
      covers: ["Personalized advanced body positioning", "Trail braking mastery", "Varied line choices", "Racecraft fundamentals tailored to you", "Video analysis for rapid improvement"],
    },
  },
  {
    id: "one-on-one",
    title: "One-on-One: Personalized Sessions at Technical Circuits",
    subtitle: "Intensive Personalized Training",
    description: "Here, your learning curve takes off. With limited entries and multiple coaches, we work intensively over two to three days. At technical circuits, we ride closely with you, offering constant feedback. Through rigorous technical drills, we help you develop strong muscle memory for the right techniques — accelerating your progression toward expert-level riding. Expect video reviews, real-time adjustments, and rapid improvement. We prepare you to channel these refined skills onto bigger circuits. Whether you aim to be a better road rider or pursue racing, we offer packages for continuous training, pushing you to achieve your goals with speed and precision.",
    price: "₹45,000",
    earlyBird: null,
    duration: "2-3 Days",
    batchSize: "1",
    level: "All Levels",
    image: programPersonal,
    badge: "EXCLUSIVE",
    badgeColor: "bg-electric-cyan",
    includes: ["Dedicated instructor", "Custom curriculum", "Flexible scheduling", "Video analysis", "Progress tracking"],
    excludes: ["Bike rental (optional)", "Riding gear", "Track fees (varies)"],
    learns: ["Dedicated 1-on-1 coach pairing", "Custom drills for your skill gaps", "Video review after every session", "Muscle memory development focus", "Progressive multi-day improvement plan"],
    closingLine: "Your goals. Your pace. Your breakthrough — with a champion coach by your side every lap.",
  },
  {
    id: "private-track",
    title: "Private Track Days – MadRabbit Style",
    subtitle: "Your Track Day, Made Effortless",
    description: "This is your track day, made effortless. We host and execute your entire private track experience — MadRabbit style. Just arrive and ride; we handle everything. From hospitality to track setup, we ensure ultimate fun, consistency, safety, and satisfaction. You focus on your ride — we'll focus on the rest. This is track day, elevated.",
    price: "Custom",
    earlyBird: null,
    duration: "Full Day",
    batchSize: "Custom",
    level: "All Levels",
    image: programSuperbike,
    badge: "PRIVATE",
    badgeColor: "bg-racing-gold",
    includes: ["Full track setup", "Hospitality", "Safety marshals", "Medical standby", "Custom experience"],
    excludes: ["Bring your own bike", "Riding gear"],
    learns: ["Complete track-day logistics handled", "Professional safety & marshal setup", "Hospitality and catering included", "Flexible group size accommodations", "Custom event branding options"],
    closingLine: "Arrive. Ride. Enjoy. We handle everything else — that's the MadRabbit promise.",
  },
  {
    id: "superbike",
    title: "Superbike School",
    subtitle: "High-Performance Machine Training",
    description: "Our superbike training program is built exclusively for high-performance machine riders. Here, we dive deep into the unique demands of superbike handling — from harnessing immense power to mastering stability at extreme speeds. We tailor every drill to the precision and control these machines require. Expect specialized body positioning, throttle finesse, braking precision, and line selection — all aligned to the power of a superbike. This is where superbike riders transform raw speed into elite control.",
    price: "₹35,000",
    earlyBird: "₹32,000",
    duration: "1 Day",
    batchSize: "4-6",
    level: "Premium",
    image: programSuperbike,
    badge: "PREMIUM",
    badgeColor: "bg-racing-gold",
    includes: ["Premium coaching", "Suspension workshop", "FMSCI certificate", "Pro video package", "VIP treatment"],
    excludes: ["Bring your own superbike", "Riding gear", "Accommodation"],
    learns: ["Precision throttle control at high RPM", "Advanced braking stability at speed", "High-speed line selection and corner exits", "Body positioning for superbike aerodynamics", "Managing bike stability at extreme lean angles"],
    closingLine: "This is where superbike riders refine their edge — power and precision in perfect harmony.",
  },
  {
    id: "open-track-mentorship",
    title: "Open Track Day Mentorship",
    subtitle: "Champion-Level Support on Track",
    description: "On these open track days, our esteemed national champions are at your service. They'll be right there with you, accessible on track and off — providing tips, answering questions, and offering guidance. Whether you're a beginner looking for key insights or an advanced rider aiming to fine-tune, this is your chance to learn from the best. It's an open track, but with champion-level support at every turn.",
    price: "₹8,000",
    earlyBird: null,
    duration: "1 Day",
    batchSize: "15-20",
    level: "All Levels",
    image: programLevel1,
    badge: "OPEN",
    badgeColor: "bg-racing-gold",
    includes: ["Safety marshals", "Medical standby", "Track briefing", "Champion mentorship"],
    excludes: ["Bring your own bike", "Riding gear"],
    learns: ["Direct access to national champions", "On-track tips and riding feedback", "Personalized corner-by-corner guidance", "Safe and structured open sessions", "Mentorship for all skill levels"],
    closingLine: "An open track with closed-door mentorship — learn from the best while you ride your best.",
  },
];

const comparisonData = [
  { feature: "Price", foundation: "₹12,000 + ₹14,000", advanced: "₹19,500", superbike: "₹32,000", oneOnOne: "₹45,000" },
  { feature: "Skill Level", foundation: "Beginner → Intermediate", advanced: "Advanced", superbike: "All Levels", oneOnOne: "Custom" },
  { feature: "Duration", foundation: "4 Days (2+2)", advanced: "2 Days", superbike: "1 Day", oneOnOne: "Flexible" },
  { feature: "Batch Size", foundation: "8-10", advanced: "6-8", superbike: "4-6", oneOnOne: "1" },
  { feature: "Bike Included", foundation: true, advanced: true, superbike: false, oneOnOne: "Optional" },
  { feature: "FMSCI Certificate", foundation: true, advanced: true, superbike: true, oneOnOne: false },
  { feature: "Video Analysis", foundation: "Level 2", advanced: "Advanced", superbike: "Full Session", oneOnOne: "Comprehensive" },
  { feature: "Data Logging", foundation: false, advanced: true, superbike: "Telemetry", oneOnOne: true },
  { feature: "Best For", foundation: "First Track Day", advanced: "Pro Racing", superbike: "SBK Owners", oneOnOne: "Personal Goals" },
];

const trackDaySessions = [
  { date: "March 15, 2026", slots: 15, track: "Bengaluru Track" },
  { date: "March 29, 2026", slots: 22, track: "Bengaluru Track" },
  { date: "April 12, 2026", slots: 20, track: "Kari Speedway" },
];

const corporatePackages = [
  { name: "Bronze", price: "₹25,000", pax: "15 Pax", duration: "Half-day", features: ["Training bikes", "Basic coaching", "Certificates"] },
  { name: "Silver", price: "₹45,000", pax: "25 Pax", duration: "Full-day", features: ["Full coaching", "Meals included", "Team Awards"], popular: true },
  { name: "Gold", price: "₹75,000", pax: "40 Pax", duration: "Full-day Premium", features: ["Photo/Video package", "Merchandise", "Awards ceremony"] },
  { name: "Platinum", price: "Custom", pax: "40+ Pax", duration: "Multi-day", features: ["Exclusive booking", "Awards Gala", "Full customization"] },
];

const Programs = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={programsHero}
              alt="Professional motorcycle track training"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-racing-black/70 via-racing-black/60 to-racing-black/90" />
          </div>
          
          <div className="racing-container relative z-10 text-center py-32">
            <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
              FMSCI Certified Training
            </p>
            <h1 className="text-white mb-6">
              Professional Motorcycle <span className="text-racing-gold">Track Training</span> Programs
            </h1>
            <p className="font-body text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              FMSCI-certified courses designed for every skill level – from your first track day to championship podiums.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <a href="#programs" className="btn-primary">
                Explore Programs
                <ArrowRight className="w-5 h-5" />
              </a>
              <Link to="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Section Heading */}
        <section className="py-6 bg-dark-gray">
          <div className="racing-container text-center">
            <h2 className="text-white mb-2">
              Find Your Perfect <span className="text-racing-gold">Motorcycle Racing Path</span>
            </h2>
            <p className="font-body text-steel-gray max-w-2xl mx-auto">
              Whether you're taking your first lap or chasing championships, we have the right program for your goals.
            </p>
          </div>
        </section>

        {/* Programs Grid */}
        <section id="programs" className="py-12 sm:py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
              {programs.map((program) => (
                <div
                  key={program.id}
                  id={program.id}
                  className={`group bg-light-gray rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-2 shadow-lg hover:shadow-xl border ${
                    program.featured ? "border-racing-gold/30 ring-1 ring-racing-gold/20" : "border-white/[0.08] hover:border-racing-gold/30"
                  }`}
                >
                  {program.requiresLevel && (
                    <div className="bg-racing-gold/20 text-racing-gold text-xs font-heading font-bold text-center py-1.5 uppercase tracking-wide">
                      ⚡ {program.requiresLevel}
                    </div>
                  )}

                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-racing-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className={`px-3 py-1.5 rounded-full ${program.badgeColor} text-racing-black font-heading font-semibold text-xs uppercase tracking-wide`}>
                        {program.badge}
                      </span>
                      {program.featured && (
                        <span className="px-3 py-1.5 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-wide shadow-lg">
                          ⭐ Most Popular
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 sm:p-8">
                    <h3 className="font-heading font-bold text-2xl text-white mb-1 group-hover:text-electric-cyan transition-colors">
                      {program.title}
                    </h3>
                    <p className="font-body text-electric-cyan font-medium mb-4">{program.subtitle}</p>
                    <p className="font-body text-steel-gray text-sm leading-relaxed mb-6">
                      {program.description}
                    </p>

                    {program.learns && (
                      <div className="mb-6">
                        <h5 className="font-heading font-bold text-white text-sm mb-3 uppercase tracking-wide">We Cover</h5>
                        <div className="grid grid-cols-2 gap-2">
                          {program.learns.map((item) => (
                            <div key={item} className="flex items-center gap-2 text-xs text-steel-gray">
                              <Check className="w-3.5 h-3.5 text-racing-gold flex-shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {program.closingLine && (
                      <p className="font-body text-electric-cyan text-sm italic mb-6">
                        {program.closingLine}
                      </p>
                    )}

                    {program.videoAnalysis && (
                      <div className="mb-6 p-4 rounded-xl bg-dark-gray border border-racing-gold/20">
                        <h5 className="font-heading font-bold text-racing-gold text-sm mb-3">{program.videoAnalysis.subHeading}</h5>
                        <p className="font-body text-steel-gray text-sm leading-relaxed mb-4">
                          {program.videoAnalysis.description}
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {program.videoAnalysis.covers.map((item) => (
                            <div key={item} className="flex items-center gap-2 text-xs text-steel-gray">
                              <Check className="w-3.5 h-3.5 text-electric-cyan flex-shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {program.prerequisites && (
                      <div className="mb-6 p-3 rounded-lg bg-dark-gray border border-white/[0.08]">
                        <h5 className="font-heading font-bold text-white text-xs mb-2 uppercase tracking-wide">Prerequisites</h5>
                        <div className="flex flex-wrap gap-2">
                          {program.prerequisites.map((item) => (
                            <span key={item} className="text-xs text-steel-gray bg-light-gray px-2 py-1 rounded-md">{item}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-6 mb-6 text-steel-gray">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-electric-cyan" />
                        <span className="font-body text-sm">{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-electric-cyan" />
                        <span className="font-body text-sm">{program.batchSize} riders</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                      <div>
                        <h5 className="font-heading font-bold text-white mb-2 text-xs uppercase">Includes:</h5>
                        <ul className="space-y-1">
                          {program.includes.slice(0, 4).map((item) => (
                            <li key={item} className="flex items-center gap-2 text-steel-gray">
                              <Check className="w-4 h-4 text-racing-gold flex-shrink-0" />
                              <span className="font-body text-xs">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-heading font-bold text-white mb-2 text-xs uppercase">Not Included:</h5>
                        <ul className="space-y-1">
                          {program.excludes.slice(0, 3).map((item) => (
                            <li key={item} className="flex items-center gap-2 text-steel-gray">
                              <X className="w-4 h-4 text-error flex-shrink-0" />
                              <span className="font-body text-xs">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-white/[0.08]">
                      <div>
                        {program.earlyBird && (
                          <span className="font-body text-sm text-medium-gray block">
                            {program.earlyBird}
                          </span>
                        )}
                        <div className="font-stat text-3xl text-racing-gold">
                          {program.earlyBird ? program.price : program.price}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Link
                          to={program.detailRoute || "/contact"}
                          className="btn-primary text-xs px-5 py-3"
                        >
                          Book Now
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section id="compare" className="py-12 sm:py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block">COMPARE PROGRAMS</span>
              <h2 className="text-white">
                Compare Track Training Programs: <span className="text-racing-gold">Choose Wisely</span>
              </h2>
              <p className="font-body text-steel-gray max-w-2xl mx-auto mt-4">
                Side-by-side comparison of all our FMSCI-certified training programs.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-light-gray rounded-2xl overflow-hidden shadow-lg">
                <thead>
                  <tr className="bg-dark-gray text-white">
                    <th className="p-5 text-left font-heading font-bold uppercase text-sm">Feature</th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">Level 1 & 2</th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">Level 3 & 4</th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">
                      Superbike
                    </th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">One-on-One</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr
                      key={row.feature}
                      className={`border-t border-white/[0.05] ${index % 2 === 0 ? "bg-light-gray" : "bg-dark-gray/50"}`}
                    >
                      <td className="p-5 font-body font-semibold text-white">{row.feature}</td>
                      {["foundation", "advanced", "superbike", "oneOnOne"].map((key) => {
                        const val = row[key as keyof typeof row];
                        return (
                          <td key={key} className={`p-5 text-center ${key === "superbike" ? "bg-racing-gold/5" : ""}`}>
                            {typeof val === "boolean" ? (
                              val ? <Check className="w-5 h-5 text-racing-gold mx-auto" /> : <X className="w-5 h-5 text-medium-gray mx-auto" />
                            ) : (
                              <span className="font-body text-steel-gray text-sm">{val}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Open Track Days */}
        <section id="track-days" className="py-12 sm:py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-error/20 text-error font-heading font-bold text-xs uppercase tracking-wide mb-4">
                Open Track Days
              </span>
              <h2 className="text-white mb-4">
                Open Track Days: Unleash Your <span className="text-racing-gold">Machine's Potential</span>
              </h2>
              <p className="font-body text-steel-gray max-w-2xl mx-auto">
                Bring your own bike for unrestricted track time with professional marshal and medical support.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08] text-center hover:border-racing-gold/30 transition-colors">
                <h4 className="font-heading font-bold text-white text-xl mb-2">Single Session</h4>
                <div className="font-stat text-4xl text-racing-gold mb-2">₹8,000</div>
                <p className="text-steel-gray text-sm mb-6">1 Day Track Access</p>
                <Link to="/contact" className="btn-primary text-sm w-full">Book Track Day</Link>
              </div>
              <div className="bg-light-gray rounded-2xl p-8 border border-racing-gold/30 ring-1 ring-racing-gold/20 text-center relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase">
                  Best Value
                </span>
                <h4 className="font-heading font-bold text-white text-xl mb-2">3-Day Bundle</h4>
                <div className="font-stat text-4xl text-racing-gold mb-2">₹21,000</div>
                <p className="text-steel-gray text-sm mb-6">Valid 6 months</p>
                <Link to="/contact" className="btn-primary text-sm w-full">Book Bundle</Link>
              </div>
              <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08] text-center hover:border-racing-gold/30 transition-colors">
                <h4 className="font-heading font-bold text-white text-xl mb-2">Season Pass</h4>
                <div className="font-stat text-4xl text-racing-gold mb-2">₹75,000</div>
                <p className="text-steel-gray text-sm mb-6">12 Sessions / 12 months</p>
                <Link to="/contact" className="btn-primary text-sm w-full">Get Season Pass</Link>
              </div>
            </div>

            <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08]">
              <h4 className="font-heading font-bold text-white text-lg mb-6">Upcoming Sessions</h4>
              <div className="grid md:grid-cols-3 gap-4">
                {trackDaySessions.map((session) => (
                  <div key={session.date} className="flex items-center justify-between p-4 bg-dark-gray rounded-xl border border-white/[0.05]">
                    <div>
                      <div className="flex items-center gap-2 text-racing-gold font-heading font-bold text-sm">
                        <Calendar className="w-4 h-4" />
                        {session.date}
                      </div>
                      <p className="text-steel-gray text-xs mt-1">{session.track}</p>
                    </div>
                    <span className="text-xs text-electric-cyan font-semibold">{session.slots} slots</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Corporate Training */}
        <section id="corporate" className="py-12 sm:py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 font-heading font-bold text-xs uppercase tracking-wide mb-4">
                Corporate Programs
              </span>
              <h2 className="text-white mb-4">
                Corporate Team Building: <span className="text-racing-gold">Accelerate Team Performance</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {corporatePackages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`bg-light-gray rounded-2xl p-6 border transition-all hover:-translate-y-1 ${
                    pkg.popular ? "border-racing-gold/30 ring-1 ring-racing-gold/20" : "border-white/[0.08] hover:border-racing-gold/30"
                  }`}
                >
                  {pkg.popular && (
                    <span className="inline-block px-2 py-0.5 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-[10px] uppercase mb-3">
                      Most Popular
                    </span>
                  )}
                  <h4 className="font-heading font-bold text-white text-xl mb-1">{pkg.name}</h4>
                  <div className="font-stat text-2xl text-racing-gold mb-1">{pkg.price}</div>
                  <p className="text-steel-gray text-xs mb-1">{pkg.pax} • {pkg.duration}</p>
                  <ul className="space-y-2 mt-4 mb-6">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-steel-gray">
                        <Check className="w-3.5 h-3.5 text-racing-gold flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn-secondary text-xs w-full py-2.5">
                    {pkg.price === "Custom" ? "Request Quote" : "Contact Us"}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 sm:py-16 lg:py-24 bg-dark-gray relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-racing-gold to-transparent" />
          
          <div className="racing-container relative z-10 text-center">
            <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
              Start Your Journey
            </p>
            <h2 className="text-white mb-6">
              Ready to Begin Your <span className="text-racing-gold">Racing Journey?</span>
            </h2>
            <p className="font-body text-lg text-steel-gray max-w-2xl mx-auto mb-6 leading-relaxed">
              Join 2,500+ riders who've transformed their skills at India's premier FMSCI-certified track school.
            </p>

            <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto mb-10">
              <div className="text-center">
                <div className="font-stat text-3xl text-racing-gold">47</div>
                <p className="text-xs text-steel-gray uppercase">Champions Trained</p>
              </div>
              <div className="text-center">
                <div className="font-stat text-3xl text-racing-gold">94%</div>
                <p className="text-xs text-steel-gray uppercase">Podium Rate</p>
              </div>
              <div className="text-center">
                <div className="font-stat text-3xl text-racing-gold">2,500+</div>
                <p className="text-xs text-steel-gray uppercase">Riders Transformed</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">
                Book Your First Track Day
                <ChevronRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Our Team
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Programs;
