import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Trophy } from "lucide-react";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const coaches = [
  {
    name: "Rajesh Kumar",
    title: "Head Coach & Founder",
    credentials: "3x National Champion • 47 Podiums • 15 Years Experience",
    image: coach1,
  },
  {
    name: "Priya Menon",
    title: "Superbike Specialist",
    credentials: "International Racer • 28 Podiums • 8 Years Coaching",
    image: coach2,
  },
  {
    name: "Arjun Singh",
    title: "Track Safety Expert",
    credentials: "Former MotoGP Marshal • Safety Certified • 10 Years",
    image: coach3,
  },
];

const CoachesSection = () => {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="racing-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-electric-cyan font-semibold mb-4">
            Expert Coaches
          </p>
          <h2 className="text-racing-black mb-4">
            Learn From National Champions
          </h2>
          <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto">
            Our coaches have collectively won 6 national championships and trained over 2,500 riders
          </p>
        </div>

        {/* Coach Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {coaches.map((coach, index) => (
            <motion.div
              key={coach.name}
              className="group text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Image */}
              <div className="relative mb-6 overflow-hidden rounded-2xl">
                <img
                  src={coach.image}
                  alt={coach.name}
                  className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4">
                  <h4 className="font-heading font-bold text-lg text-racing-black mb-1">
                    {coach.name}
                  </h4>
                  <p className="text-electric-cyan font-medium text-sm mb-2">
                    {coach.title}
                  </p>
                  <p className="text-xs text-medium-gray">
                    {coach.credentials}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/about" className="btn-secondary">
            Meet The Full Team
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoachesSection;
