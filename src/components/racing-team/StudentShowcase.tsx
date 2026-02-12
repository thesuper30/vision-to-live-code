import { motion } from "framer-motion";
import { Flag, Award } from "lucide-react";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import teamBriefing from "@/assets/racing-team/team-briefing.jpg";
import certificate from "@/assets/racing-team/certificate.jpg";
import coaching from "@/assets/racing-team/coaching.jpg";

const students = [
  {
    name: "Amit Sharma",
    title: "2024 Rookie Champion",
    achievements: "National Champion • 12 Podiums",
    image: coach1,
  },
  {
    name: "Sneha Patel",
    title: "First Female Podium Finisher",
    achievements: "Regional Champion • 8 Podiums",
    image: coach2,
  },
  {
    name: "Karthik Reddy",
    title: "Superbike Division Leader",
    achievements: "2x Regional Champion • 15 Podiums",
    image: coach3,
  },
  {
    name: "Raj Menon",
    title: "Rising Star 2024",
    achievements: "3 Race Wins • Fastest Lap",
    image: teamBriefing,
  },
  {
    name: "Deepak Kumar",
    title: "Certified Graduate",
    achievements: "Level 3 Certified • 5 Podiums",
    image: certificate,
  },
  {
    name: "Arjun Nair",
    title: "Track Day Champion",
    achievements: "Best Lap Time • 7 Podiums",
    image: coaching,
  },
];

const StudentShowcase = () => {
  return (
    <section className="section-light">
      <div className="racing-container">
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Award className="w-5 h-5 text-racing-gold" />
            <span className="text-pre-heading">Our Racers</span>
          </div>
          <h2 className="text-foreground mb-4">Meet The Team</h2>
          <p className="font-body text-steel-gray max-w-xl mx-auto">
            Graduates who've gone from training sessions to championship podiums
          </p>
        </div>

        {/* Stacked / overlapping card grid with 3D tilt on hover */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {students.map((student, i) => (
            <motion.div
              key={student.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, rotateY: 3, rotateX: -2 }}
              style={{ perspective: "1000px" }}
              className="group relative bg-light-gray rounded-2xl overflow-hidden border border-white/[0.08] hover:border-racing-gold/30 transition-all duration-400 shadow-lg hover:shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={student.image}
                  alt={student.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-racing-black/90 via-racing-black/30 to-transparent" />

                {/* Racing flag icon */}
                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 rounded-full bg-racing-gold/20 backdrop-blur-sm flex items-center justify-center border border-racing-gold/30">
                    <Flag className="w-5 h-5 text-racing-gold" />
                  </div>
                </div>

                {/* Info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="premium-tag-gold text-xs mb-2">
                    {student.title}
                  </span>
                  <h4 className="font-heading font-bold text-xl text-white mt-2 mb-1">
                    {student.name}
                  </h4>
                  <p className="text-white/70 text-sm font-body">
                    {student.achievements}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentShowcase;
