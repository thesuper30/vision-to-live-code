import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { RevealOnScroll, ThrottleTwistCard, AnimatedCounter } from "./animations";
import { Trophy } from "lucide-react";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const coaches = [
  {
    name: "Rajesh Kumar",
    title: "Head Coach & 3x National Champion",
    image: coach1,
    championships: 3,
    podiums: 47,
    students: 500,
    badges: ["2019 Champion", "15 Podiums", "8 Years Teaching"],
  },
  {
    name: "Priya Menon",
    title: "Superbike Specialist & International Racer",
    image: coach2,
    championships: 2,
    podiums: 28,
    students: 300,
    badges: ["International Racer", "Superbike Expert"],
  },
  {
    name: "Arjun Singh",
    title: "Track Safety Expert & Former MotoGP Marshal",
    image: coach3,
    championships: 1,
    podiums: 19,
    students: 400,
    badges: ["Safety Certified", "MotoGP Experience"],
  },
];

const CoachesSection = () => {
  return (
    <section id="team" className="py-28 bg-gradient-to-b from-background via-light-gray/30 to-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-electric-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />
      
      <div className="racing-container relative z-10">
        {/* Section Header */}
        <RevealOnScroll className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-cyan/10 text-electric-cyan text-sm font-semibold uppercase tracking-wider mb-6">
            Learn From The Best
          </span>
          <h2 className="text-racing-black mb-6">
            MEET OUR <span className="text-gradient-cyan">CHAMPIONS</span>
          </h2>
          <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto leading-relaxed">
            National champions and international racers guiding your journey to the podium
          </p>
        </RevealOnScroll>

        {/* Coach Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {coaches.map((coach, index) => (
            <RevealOnScroll key={coach.name} delay={index * 0.15}>
              <ThrottleTwistCard>
                <motion.div 
                  className="group bg-white rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-xl transition-all duration-400"
                  whileHover={{ y: -8 }}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <motion.img
                      src={coach.image}
                      alt={coach.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-racing-black via-racing-black/30 to-transparent" />
                    
                    {/* Trophy Badge */}
                    <motion.div 
                      className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-racing-gold to-racing-gold/80 rounded-xl flex items-center justify-center shadow-lg"
                      whileHover={{ rotate: 15, scale: 1.1 }}
                    >
                      <Trophy className="w-6 h-6 text-racing-black" />
                    </motion.div>
                    
                    {/* Badges */}
                    <div className="absolute bottom-20 left-4 right-4 flex flex-wrap gap-2">
                      {coach.badges.map((badge) => (
                        <span 
                          key={badge}
                          className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-medium border border-white/20"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                    
                    {/* Name overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h4 className="font-heading font-bold text-2xl text-white mb-1">{coach.name}</h4>
                      <p className="font-body text-electric-cyan font-medium text-sm">{coach.title}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="p-6 bg-gradient-to-r from-racing-black to-dark-gray">
                    <div className="flex justify-between text-center">
                      <div>
                        <div className="font-stat text-2xl text-racing-gold">
                          <AnimatedCounter value={coach.podiums} suffix="+" />
                        </div>
                        <div className="font-body text-xs uppercase tracking-wider text-steel-gray">
                          Podiums
                        </div>
                      </div>
                      <div className="w-px bg-white/10" />
                      <div>
                        <div className="font-stat text-2xl text-racing-gold">
                          <AnimatedCounter value={coach.championships} />
                        </div>
                        <div className="font-body text-xs uppercase tracking-wider text-steel-gray">
                          Championships
                        </div>
                      </div>
                      <div className="w-px bg-white/10" />
                      <div>
                        <div className="font-stat text-2xl text-racing-gold">
                          <AnimatedCounter value={coach.students} suffix="+" />
                        </div>
                        <div className="font-body text-xs uppercase tracking-wider text-steel-gray">
                          Students
                        </div>
                      </div>
                    </div>

                    {/* CTA - appears on hover */}
                    <motion.div 
                      className="mt-5 pt-5 border-t border-white/10"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <a href="#" className="block text-center font-heading font-semibold text-sm uppercase tracking-wide text-white hover:text-racing-gold transition-colors">
                        View Full Profile →
                      </a>
                    </motion.div>
                  </div>
                </motion.div>
              </ThrottleTwistCard>
            </RevealOnScroll>
          ))}
        </div>

        {/* CTA */}
        <RevealOnScroll className="text-center" delay={0.4}>
          <Link to="/about" className="btn-secondary">
            Meet The Full Team
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default CoachesSection;
