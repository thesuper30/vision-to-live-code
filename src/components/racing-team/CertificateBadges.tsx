import { motion } from "framer-motion";
import { Award, Shield, Flag, Trophy, Star, Target } from "lucide-react";

const badges = [
  {
    icon: Shield,
    title: "FMSCI Certified",
    description: "Official Federation of Motor Sports Clubs of India certification",
    color: "text-electric-cyan",
    bgColor: "bg-electric-cyan/10",
    borderColor: "border-electric-cyan/20",
  },
  {
    icon: Award,
    title: "Safety Training",
    description: "International standard safety protocols and training",
    color: "text-racing-gold",
    bgColor: "bg-racing-gold/10",
    borderColor: "border-racing-gold/20",
  },
  {
    icon: Flag,
    title: "Track Completion",
    description: "Certified track familiarization and competency badge",
    color: "text-electric-cyan",
    bgColor: "bg-electric-cyan/10",
    borderColor: "border-electric-cyan/20",
  },
  {
    icon: Trophy,
    title: "Championship Wins",
    description: "Multiple national and regional championship victories",
    color: "text-racing-gold",
    bgColor: "bg-racing-gold/10",
    borderColor: "border-racing-gold/20",
  },
  {
    icon: Star,
    title: "Rider Excellence",
    description: "Outstanding performance and sportsmanship recognition",
    color: "text-electric-cyan",
    bgColor: "bg-electric-cyan/10",
    borderColor: "border-electric-cyan/20",
  },
  {
    icon: Target,
    title: "Precision Riding",
    description: "Advanced cornering and braking technique mastery",
    color: "text-racing-gold",
    bgColor: "bg-racing-gold/10",
    borderColor: "border-racing-gold/20",
  },
];

const CertificateBadges = () => {
  return (
    <section className="section-dark">
      <div className="racing-container">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Award className="w-5 h-5 text-racing-gold" />
            <span className="text-pre-heading">Certifications & Achievements</span>
          </div>
          <h2 className="text-foreground mb-4">
            Our <span className="text-gradient-gold">Badges of Honor</span>
          </h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Recognized certifications and achievements earned on the track
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`racing-card text-center group cursor-default`}
            >
              <div
                className={`w-16 h-16 rounded-2xl ${badge.bgColor} border ${badge.borderColor} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <badge.icon className={`w-8 h-8 ${badge.color}`} />
              </div>
              <h4 className="font-heading font-bold text-lg text-foreground mb-2">
                {badge.title}
              </h4>
              <p className="font-body text-steel-gray text-sm leading-relaxed">
                {badge.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificateBadges;
