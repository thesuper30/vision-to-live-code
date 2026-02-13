import { useState } from "react";
import { Shield, AlertTriangle, CheckCircle, Flag, Wrench, Heart, Bike, Eye, Leaf, Users, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const safetySections = [
  {
    icon: Heart,
    title: "Pre-Track Preparation",
    items: [
      "Ensure you're in good health with no recent injuries",
      "Disclose any medical conditions during registration",
      "Stay well-hydrated before and during track day",
      "Get adequate sleep the night before",
      "Avoid alcohol for 24 hours before riding",
      "Arrive early to settle in and relax",
      "Attend the mandatory safety briefing focused",
      "Start slow and build confidence gradually",
    ],
  },
  {
    icon: Shield,
    title: "Mandatory Safety Gear",
    items: [
      "Full-face helmet mandatory — ISI, DOT, ECE, or SNELL certified",
      "Proper fit with no movement when shaking head — no cracks or helmets older than 5 years",
      "Full one-piece or two-piece leather racing suit with armor in shoulders, elbows, back, hips, and knees",
      "Full-finger leather or synthetic racing gloves, gauntlet style preferred",
      "Full racing boots covering ankles completely with proper grip",
      "Back protector or spine armor highly recommended",
      "Chest protector for high-speed sessions recommended",
      "Knee sliders for proper body positioning reference",
    ],
  },
  {
    icon: Flag,
    title: "Track Flag Signals",
    items: [
      "🟢 Green Flag: Track is clear, normal riding",
      "🟡 Yellow Flag: Caution, hazard on track, no overtaking, slow down",
      "🟡 Yellow Flag Waving: Extreme caution, be prepared to stop",
      "🔴 Red Flag: Session stopped, slow down immediately and return to pit",
      "⬛ Black Flag: Serious issue, return to pit immediately",
      "🔵 Blue Flag: Faster rider approaching, hold your line",
      "🏁 Checkered Flag: Session ending, complete current lap and return",
      "⬜ White Flag: Slow moving vehicle on track",
    ],
  },
  {
    icon: Users,
    title: "On-Track Rules & Etiquette",
    items: [
      "Respect all riders regardless of skill level",
      "Predictable riding is safe riding — hold your line",
      "Use proper hand signals for slowing or coming off track",
      "No sudden movements or direction changes",
      "Pass on straights, not in corners — ensure complete control",
      "Leave adequate space, don't cut riders off",
      "Stay in your assigned skill group",
      "Pit lane speed limit strictly enforced (60 kmph)",
    ],
  },
  {
    icon: Wrench,
    title: "Bike Technical Requirements",
    items: [
      "Valid registration and current insurance",
      "No fluid leaks: oil, coolant, or brake fluid",
      "Properly functioning throttle with smooth return",
      "Brakes in good condition, no spongy feel",
      "Tires with minimum 70% tread remaining",
      "All lights taped over to prevent glass on track",
      "Mirrors removed or taped over",
      "Chain properly tensioned and lubricated",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Emergency Procedures",
    items: [
      "If you crash: try to get off the racing line if possible",
      "Move to safe area beyond track edge and signal marshals",
      "Don't try to restart bike on track — wait for marshal assistance",
      "If you see a crash: hold your line and safely reduce speed",
      "Follow yellow flag procedures and give incident area wide berth",
      "Medical crew responds immediately to all incidents",
      "Ambulance always on standby — nearest hospital details in briefing",
      "Medical clearance required to continue after any incident",
    ],
  },
  {
    icon: Eye,
    title: "Track Riding Best Practices",
    items: [
      "Look where you want to go, not at hazards — focus far ahead",
      "Use reference points for braking and turn-in",
      "Smooth throttle, brake, and steering inputs — smoothness equals speed",
      "Proper body position as learned in training — stay relaxed",
      "Use legs to grip tank, not arms",
      "Weight on outside peg in corners",
      "Know your limits — ride within your comfort zone",
      "Speed comes naturally with proper technique",
    ],
  },
  {
    icon: Leaf,
    title: "Code of Conduct",
    items: [
      "Treat all staff, coaches, and fellow riders with respect",
      "No aggressive or confrontational behavior",
      "Accept coaching feedback graciously",
      "Alcohol or drugs absolutely forbidden — zero tolerance",
      "No unauthorized passengers on track",
      "Safety violations result in immediate black flag",
      "Dangerous riding results in ban — no refunds for behavior-related removals",
      "Help create a positive learning environment for everyone",
    ],
  },
];

const ResourcesSafety = () => {
  const [expandedSections, setExpandedSections] = useState<Record<number, boolean>>({ 0: true });

  const toggleSection = (index: number) => {
    setExpandedSections(prev => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section id="safety-guidelines" className="py-16 md:py-24 bg-racing-black scroll-mt-24">
      <div className="racing-container">
        <div className="text-center mb-12">
          <p className="text-pre-heading mb-4">Safety First</p>
          <h2 className="text-white mb-4">
            Track Safety <span className="text-gradient-gold">Guidelines</span>
          </h2>
          <p className="font-body text-steel-gray max-w-2xl mx-auto">
            Your safety is our priority. Understand and follow these comprehensive guidelines for a safe, enjoyable track experience.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-3">
          {safetySections.map((section, index) => {
            const isOpen = expandedSections[index];
            const Icon = section.icon;

            return (
              <div key={section.title} className="bg-light-gray rounded-xl border border-white/[0.08] overflow-hidden">
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full flex items-center gap-4 p-4 md:p-5 text-left group"
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${isOpen ? "bg-electric-cyan/20" : "bg-dark-gray"}`}>
                    <Icon className={`w-5 h-5 ${isOpen ? "text-electric-cyan" : "text-steel-gray"}`} />
                  </div>
                  <span className={`font-heading font-semibold text-base sm:text-lg flex-1 transition-colors ${isOpen ? "text-electric-cyan" : "text-white group-hover:text-electric-cyan"}`}>
                    {section.title}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-medium-gray transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-4 md:px-5 pb-5 pl-16 md:pl-[76px]">
                        <ul className="space-y-3">
                          {section.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle className="w-4 h-4 text-electric-cyan flex-shrink-0 mt-0.5" />
                              <span className="font-body text-steel-gray text-sm leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Emergency Contact */}
        <div className="max-w-4xl mx-auto mt-10 bg-gradient-to-r from-error/20 to-error/5 border border-error/30 rounded-xl p-6 md:p-8 text-center">
          <Heart className="w-10 h-10 text-error mx-auto mb-3" />
          <h3 className="font-heading font-semibold text-xl text-white mb-2">Emergency Contact</h3>
          <p className="text-steel-gray text-sm mb-4">In case of emergency during your session, contact our safety team immediately</p>
          <a href="tel:+919876543210" className="font-stat text-2xl text-electric-cyan hover:text-white transition-colors">
            +91 98765 43210
          </a>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-steel-gray mb-4">Ready to ride safely?</p>
          <Link to="/programs" className="btn-primary text-sm">Book FMSCI-Certified Training</Link>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSafety;
