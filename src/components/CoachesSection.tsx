import CoachCard from "./CoachCard";
import { Link } from "react-router-dom";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";

const coaches = [
  {
    name: "Rajesh Kumar",
    title: "Head Coach & Founder",
    image: coach1,
    championships: 5,
    podiums: 47,
    experience: 15,
  },
  {
    name: "Arjun Sharma",
    title: "Senior Racing Instructor",
    image: coach2,
    championships: 3,
    podiums: 28,
    experience: 8,
  },
  {
    name: "Priya Nair",
    title: "Advanced Techniques Coach",
    image: coach3,
    championships: 2,
    podiums: 19,
    experience: 6,
  },
];

const CoachesSection = () => {
  return (
    <section id="team" className="py-24 bg-gradient-to-b from-light-gray/50 to-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-electric-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-racing-gold/5 rounded-full blur-3xl" />
      
      <div className="racing-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-pre-heading mb-4 block">MEET OUR COACHES</span>
          <h2 className="text-racing-black mb-6">
            LEARN FROM <span className="text-gradient-cyan">CHAMPIONS</span>
          </h2>
          <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto leading-relaxed">
            Our coaches are not just instructors—they're national champions who've lived the racing life and know what it takes to win.
          </p>
        </div>

        {/* Coach Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coaches.map((coach, index) => (
            <div
              key={coach.name}
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 150}ms`, animationFillMode: "forwards" }}
            >
              <CoachCard {...coach} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/about" className="btn-secondary">
            Meet The Full Team
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoachesSection;