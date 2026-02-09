import ProgramCard from "./ProgramCard";
import { Link } from "react-router-dom";
import programLevel1 from "@/assets/program-level1.jpg";
import programLevel3 from "@/assets/program-level3.jpg";
import programSuperbike from "@/assets/program-superbike.jpg";
import programPersonal from "@/assets/program-personal.jpg";

const programs = [
  {
    title: "Level 1 & 2",
    description:
      "Foundation track school for beginners. Learn track riding basics, body positioning, braking techniques, and corner mastery.",
    price: "₹24,999",
    duration: "2 Days",
    level: "Beginner",
    image: programLevel1,
    featured: true,
  },
  {
    title: "Level 3 Advanced",
    description:
      "Advanced race school for certified riders. Master race starts, overtaking, racecraft, and competitive racing tactics.",
    price: "₹34,999",
    duration: "2 Days",
    level: "Advanced",
    image: programLevel3,
  },
  {
    title: "Superbike School",
    description:
      "Premium coaching for superbike owners. Advanced suspension setup, bike optimization, and high-speed techniques.",
    price: "₹44,999",
    duration: "2 Days",
    level: "Premium",
    image: programSuperbike,
  },
  {
    title: "One-on-One Coaching",
    description:
      "Personalized training with dedicated instructor. Custom curriculum based on your goals and skill level.",
    price: "₹14,999",
    duration: "Per Session",
    level: "Personal",
    image: programPersonal,
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-24 bg-gradient-to-b from-background to-light-gray/30">
      <div className="racing-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-pre-heading mb-4 block">OUR TRAINING PROGRAMS</span>
          <h2 className="text-racing-black mb-6">
            CHOOSE YOUR <span className="text-gradient-cyan">PATH</span>
          </h2>
          <p className="font-body text-lg text-medium-gray max-w-2xl mx-auto leading-relaxed">
            Whether you're a first-time track rider or an aspiring champion, we have a program designed for your journey.
          </p>
        </div>

        {/* Program Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className="opacity-0 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
            >
              <ProgramCard {...program} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/programs" className="btn-secondary">
            Compare All Programs
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;