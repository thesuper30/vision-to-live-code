import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MotoGPHero from "@/components/MotoGPHero";
import ExpertTrainers from "@/components/ExpertTrainers";
import LearningPath from "@/components/LearningPath";
import WhatToWatch from "@/components/WhatToWatch";
import Documentaries from "@/components/Documentaries";
import DynamicSubNav from "@/components/DynamicSubNav";
import { Clock, Users, Check, X, ArrowRight, ChevronRight, Shield, Calendar, Zap } from "lucide-react";
import programLevel1 from "@/assets/program-level1-new.jpg";
import programLevel3 from "@/assets/program-level3-new.jpg";
import programSuperbike from "@/assets/program-superbike-new.jpg";
import programPersonal from "@/assets/program-personal-new.jpg";
import programsHero from "@/assets/programs-hero.jpg";

const corePrograms = [
  {
    id: "level-1-2",
    detailRoute: "/courses/street-riding-foundation",
    title: "Level 1 & 2 — Riding Foundations",
    tagline: "Master essential track basics — from body position to race lines",
    image: programLevel1,
    badge: "FOUNDATION",
    badgeColor: "bg-electric-cyan",
    duration: "4 Days",
    level: "Beginner → Intermediate",
    featured: true,
  },
  {
    id: "level-3-4",
    detailRoute: "/track-riding-training",
    title: "Level 3 & 4 — Advanced Techniques",
    tagline: "Advanced body position, trail braking, racecraft & video analysis",
    image: programLevel3,
    badge: "ADVANCED",
    badgeColor: "bg-racing-gold",
    duration: "2 Days",
    level: "Advanced",
  },
  {
    id: "superbike",
    detailRoute: "/courses/superbike-school",
    title: "Superbike School",
    tagline: "High-performance machine mastery — where power meets precision",
    image: programSuperbike,
    badge: "PREMIUM",
    badgeColor: "bg-racing-gold",
    duration: "1 Day",
    level: "Premium",
  },
];

const trackPrograms = [
  {
    id: "open-track-mentorship",
    detailRoute: "/courses/open-track-days",
    title: "Open Track Days",
    tagline: "Ride with national champions — champion mentorship at every turn",
    image: programLevel1,
    badge: "OPEN",
    badgeColor: "bg-racing-gold",
    duration: "1 Day",
    level: "All Levels",
  },
  {
    id: "private-track",
    detailRoute: "/courses/corporate-training",
    title: "Private Track Days (Corporate)",
    tagline: "Your track day, made effortless — we handle everything",
    image: programSuperbike,
    badge: "PRIVATE",
    badgeColor: "bg-racing-gold",
    duration: "Full Day",
    level: "All Levels",
  },
  {
    id: "one-on-one",
    detailRoute: "/courses/one-on-one-coaching",
    title: "One-on-One Coaching",
    tagline: "Intensive personalized sessions at technical circuits",
    image: programPersonal,
    badge: "EXCLUSIVE",
    badgeColor: "bg-electric-cyan",
    duration: "2-3 Days",
    level: "All Levels",
  },
];

const comparisonData = [
  { feature: "Price", foundation: "₹12,000 + ₹14,000", advanced: "₹19,500", superbike: "₹32,000", oneOnOne: "₹45,000" },
  { feature: "Skill Level", foundation: "Beginner → Intermediate", advanced: "Advanced", superbike: "All Levels", oneOnOne: "Custom" },
  { feature: "Duration", foundation: "4 Days (2+2)", advanced: "2 Days", superbike: "1 Day", oneOnOne: "Flexible" },
  { feature: "Batch Size", foundation: "8-10", advanced: "6-8", superbike: "4-6", oneOnOne: "1" },
  { feature: "Bike Included", foundation: true, advanced: true, superbike: false, oneOnOne: "Optional" },
  { feature: "Certificate", foundation: true, advanced: true, superbike: true, oneOnOne: false },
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

const ProgramCard = ({ program }: { program: typeof corePrograms[0] }) => (
  <Link
    to={program.detailRoute}
    className="group relative rounded-2xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
  >
    <div className="relative h-[420px] overflow-hidden">
      <img
        src={program.image}
        alt={program.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-racing-black via-racing-black/40 to-transparent" />

      {/* Badge */}
      <div className="absolute top-4 left-4 flex gap-2">
        <span className={`px-3 py-1.5 rounded-full ${program.badgeColor} text-racing-black font-heading font-semibold text-xs uppercase tracking-wide`}>
          {program.badge}
        </span>
        {program.featured && (
          <span className="px-3 py-1.5 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase tracking-wide">
            ⭐ Popular
          </span>
        )}
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="font-heading font-bold text-xl text-white mb-2 group-hover:text-racing-gold transition-colors">
          {program.title}
        </h3>
        <p className="text-steel-gray text-sm mb-4 line-clamp-2">{program.tagline}</p>

        <div className="flex items-center gap-4 mb-4">
          <span className="inline-flex items-center gap-1 text-xs text-electric-cyan bg-electric-cyan/10 px-2.5 py-1 rounded-full">
            <Clock className="w-3 h-3" /> {program.duration}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-racing-gold bg-racing-gold/10 px-2.5 py-1 rounded-full">
            {program.level}
          </span>
        </div>

        <div className="inline-flex items-center gap-2 text-racing-gold font-heading font-semibold text-sm uppercase group-hover:gap-3 transition-all">
          View Details <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  </Link>
);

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
      <main>
        {/* 1. Hero Section */}
        <MotoGPHero
          backgroundImage={programsHero}
          headline="Professional Motorcycle Track Training Programs"
          subtitle="Courses designed for every skill level – from your first track day to championship podiums."
          badge="PROGRAMS"
          ctaButtons={[
            { label: "Explore Programs", to: "#core-programs", primary: true },
            { label: "Contact Us", to: "/contact" },
          ]}
        />

        <DynamicSubNav />

        {/* 2. Your Learning Path */}
        <div id="learning-path" data-submenu-label="Learning Path">
          <LearningPath />
        </div>

        {/* 3. Core Training Programs */}
        <section id="core-programs" data-submenu-label="Core Programs" className="py-12 sm:py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="mb-10">
              <p className="text-xs uppercase tracking-widest text-electric-cyan font-semibold mb-2">Row 1</p>
              <h3 className="font-heading font-bold text-2xl text-white uppercase">
                Core Training <span className="text-racing-gold">Programs</span>
              </h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {corePrograms.map((p) => <ProgramCard key={p.id} program={p} />)}
            </div>
          </div>
        </section>

        {/* 4. Track Experience Programs */}
        <section id="track-experience" data-submenu-label="Track Experience" className="py-12 sm:py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="mb-10">
              <p className="text-xs uppercase tracking-widest text-electric-cyan font-semibold mb-2">Row 2</p>
              <h3 className="font-heading font-bold text-2xl text-white uppercase">
                Track Experience <span className="text-racing-gold">Programs</span>
              </h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trackPrograms.map((p) => <ProgramCard key={p.id} program={p} />)}
            </div>
          </div>
        </section>

        {/* 5. Compare Programs */}
        <section id="compare-programs" data-submenu-label="Compare Programs" className="py-12 sm:py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="text-pre-heading mb-4 block">COMPARE PROGRAMS</span>
              <h2 className="text-white">
                Compare Track Training Programs: <span className="text-racing-gold">Choose Wisely</span>
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-light-gray rounded-2xl overflow-hidden shadow-lg">
                <thead>
                  <tr className="bg-dark-gray text-white">
                    <th className="p-5 text-left font-heading font-bold uppercase text-sm">Feature</th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">Level 1 & 2</th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">Level 3 & 4</th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">Superbike</th>
                    <th className="p-5 text-center font-heading font-bold uppercase text-sm">One-on-One</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={row.feature} className={`border-t border-white/[0.05] ${index % 2 === 0 ? "bg-light-gray" : "bg-dark-gray/50"}`}>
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

        {/* 6. Open Track Days */}
        <section id="open-track-days" data-submenu-label="Open Track Days" className="py-12 sm:py-16 lg:py-24 bg-racing-black">
          <div className="racing-container">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-error/20 text-error font-heading font-bold text-xs uppercase tracking-wide mb-4">
                Open Track Days
              </span>
              <h2 className="text-white mb-4">
                Open Track Days: Unleash Your <span className="text-racing-gold">Machine's Potential</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-light-gray rounded-2xl p-8 border border-white/[0.08] text-center hover:border-racing-gold/30 transition-colors">
                <h4 className="font-heading font-bold text-white text-xl mb-2">Single Session</h4>
                <div className="font-stat text-4xl text-racing-gold mb-2">₹8,000</div>
                <p className="text-steel-gray text-sm mb-6">1 Day Track Access</p>
                <Link to="/contact" className="btn-primary text-sm w-full">Book Track Day</Link>
              </div>
              <div className="bg-light-gray rounded-2xl p-8 border border-racing-gold/30 ring-1 ring-racing-gold/20 text-center relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-xs uppercase">Best Value</span>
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

        {/* 7. Corporate Team Building */}
        <section id="corporate-training" data-submenu-label="Corporate Training" className="py-12 sm:py-16 lg:py-24 bg-dark-gray">
          <div className="racing-container">
            <div className="text-center mb-12">
              <h2 className="text-white mb-4">
                Corporate Team Building: <span className="text-racing-gold">Accelerate Team Performance</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {corporatePackages.map((pkg) => (
                <div key={pkg.name} className={`bg-light-gray rounded-2xl p-6 border transition-all hover:-translate-y-1 ${pkg.popular ? "border-racing-gold/30 ring-1 ring-racing-gold/20" : "border-white/[0.08] hover:border-racing-gold/30"}`}>
                  {pkg.popular && (
                    <span className="inline-block px-2 py-0.5 rounded-full bg-racing-gold text-racing-black font-heading font-bold text-[10px] uppercase mb-3">Most Popular</span>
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

        {/* 8. Expert Trainers */}
        <div id="expert-trainers" data-submenu-label="Expert Trainers">
          <ExpertTrainers />
        </div>

        {/* 9. What to Watch */}
        <div id="what-to-watch" data-submenu-label="What to Watch">
          <WhatToWatch />
        </div>

        {/* 10. Hear Your Mentors */}
        <div id="hear-your-mentors" data-submenu-label="Hear Your Mentors">
          <Documentaries />
        </div>

        {/* 11. Ready to Begin */}
        <section id="get-started" data-submenu-label="Get Started" className="py-12 sm:py-16 lg:py-24 bg-dark-gray relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-racing-gold to-transparent" />
          <div className="racing-container relative z-10 text-center">
            <h2 className="text-white mb-4">
              Ready to Take the <span className="text-racing-gold">Track?</span>
            </h2>
            <p className="text-steel-gray max-w-xl mx-auto mb-10 font-body">
              Whether you're a beginner stepping onto the track for the first time or a seasoned rider chasing podium finishes — your journey starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="#core-programs" className="btn-secondary inline-flex items-center gap-2">
                View Programs
              </Link>
              <Link to="/book-session" className="btn-primary inline-flex items-center gap-2">
                Book Your Session
                <ChevronRight className="w-5 h-5" />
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
